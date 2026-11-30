import sys
import json
import boto3

from datetime import datetime, timedelta, timezone

from awsglue.utils import getResolvedOptions
from awsglue.context import GlueContext
from awsglue.job import Job
from awsglue.dynamicframe import DynamicFrame

from pyspark.context import SparkContext
from pyspark.sql.types import StructType, StructField, StringType, LongType
from pyspark.sql.functions import current_timestamp, date_format


# Collect all log events, handling pagination
def get_all_log_events(
    client, log_group, filter_pattern, start_time=None, end_time=None
):
    kwargs = {"logGroupName": log_group, "filterPattern": filter_pattern}

    if start_time is not None and end_time is not None:
        kwargs["startTime"] = start_time
        kwargs["endTime"] = end_time

    all_events = []
    next_token = None

    while True:
        if next_token:
            kwargs["nextToken"] = next_token

        response = client.filter_log_events(**kwargs)
        all_events.extend(response.get("events", []))

        next_token = response.get("nextToken")

        if not next_token:
            break

    return all_events


# ------- Step 1 -------
# Initialize Glue context and logger.

args = getResolvedOptions(
    sys.argv, ["JOB_NAME", "cloudwatch_endpoint", "s3_endpoint", "batch_size"]
)

sc = SparkContext()
glueContext = GlueContext(sc)
spark = glueContext.spark_session

job = Job(glueContext)
job.init(args["JOB_NAME"], args)

logger = glueContext.get_logger()

logger.info("Starting Script for ETL of Submissions Cloudwatch data")


# ------- Step 2 -------
# Determine the CloudWatch date range.

log_group = args["cloudwatch_endpoint"]

client = boto3.client("logs")

end_time = int(datetime.now(timezone.utc).timestamp() * 1000)

if args["batch_size"] == "daily":
    start_time = int(
        (datetime.now(timezone.utc) - timedelta(days=1)).timestamp() * 1000
    )
else:
    # Set start time as Jan 25, 2024, to avoid a bug with fetching
    # events prior to this date.
    start_time = int(datetime(2024, 1, 25, tzinfo=timezone.utc).timestamp() * 1000)


# ------- Step 3 -------
# Retrieve submission events from CloudWatch.

events = get_all_log_events(
    client, log_group, '"Submission processed successfully"', start_time, end_time
)

logger.info(f"Retrieved {len(events)} submission events from CloudWatch")


# Example of log produced by the Submission lambda function.
# 'attachments' property is optional as it only concerns submissions with file attachments
# {
#     "timestamp": "2026-11-30T18:24:09.830+00:00",
#     "level": "INFO",
#     "message": "Submission processed successfully",
#     "context": {
#         "gcForms": {
#             "submissionId": "8be50be4-b11c-4207-907c-06c4b75be8cc",
#             "formId": "cmwz82k2i000036mr3ohkio23",
#             "attachments": "[{\"id\":\"cc46512f-7951-4abf-b9b7-0f6e0a6b6718\",\"name\":\"image.jpeg\",\"size\":1804468,\"checksum\":\"553b1fa3f0f58f503a77b84a110c0b2a\",\"s3AccessKey\":\"form_attachments/2026-11-30/8be50be4-b11c-4207-907c-06c4b75be8cc/cc46512f-7951-4abf-b9b7-0f6e0a6b6718/image.jpeg\"},{\"id\":\"ae8a947a-19b3-4ebc-8f98-f6d977d84f79\",\"name\":\"image2.jpeg\",\"size\":4505904,\"checksum\":\"471858ed3969a1fc41d9bbd11fdfb5ed\",\"s3AccessKey\":\"form_attachments/2026-11-30/8be50be4-b11c-4207-907c-06c4b75be8cc/ae8a947a-19b3-4ebc-8f98-f6d977d84f79/image2.jpeg\"}]"
#         },
#         "aws": {
#             "awsRequestId": "c5914796-a78c-4b58-be9f-a6f376c4c6f0",
#             "xRayTraceId": "1-6b0dbf49-7e2010e77cc347fd71656966",
#             "lambdaColdStart": false
#         }
#     }
# }


# ------- Step 4 -------
# Extract submission and attachment information.

submission_rows = []
attachment_rows = []

for event in events:
    message = event.get("message", "")

    try:
        parsed = json.loads(message)
    except (json.JSONDecodeError, TypeError):
        logger.warning("Skipping a CloudWatch event because it is not valid JSON")
        continue

    gc_forms = parsed.get("context", {}).get("gcForms", {})

    submission_id = gc_forms.get("submissionId")
    form_id = gc_forms.get("formId")

    if not submission_id or not form_id:
        logger.warning(
            "Skipping a CloudWatch event because submissionId or formId is missing"
        )
        continue

    # Extract submission information.
    submission_rows.append(
        {
            "submission_id": submission_id,
            "form_id": form_id,
        }
    )

    # Extract attachment information.
    attachments = gc_forms.get("attachments")

    if not attachments:
        continue

    try:
        # Attachments are stored as a JSON-encoded string.
        if isinstance(attachments, str):
            attachments = json.loads(attachments)

        for attachment in attachments:
            attachment_rows.append(
                {
                    "submission_id": submission_id,
                    "file_id": attachment.get("id"),
                    "file_size": attachment.get("size"),
                }
            )

    except (json.JSONDecodeError, TypeError):
        logger.warning(f"Unable to parse attachments for submission {submission_id}")


logger.info(f"Extracted {len(submission_rows)} submissions")
logger.info(f"Extracted {len(attachment_rows)} attachments")


# ------- Step 5 -------
# Write submissions to S3.

spark_current_timestamp = date_format(
    current_timestamp(), "yyyy-MM-dd HH:mm:ss.SSSSSSSSS"
)

if submission_rows:

    submissions_schema = StructType(
        [
            StructField("submission_id", StringType(), True),
            StructField("form_id", StringType(), True),
        ]
    )

    submissions_df = spark.createDataFrame(
        submission_rows, schema=submissions_schema
    ).withColumn("timestamp", spark_current_timestamp)

    submissions = DynamicFrame.fromDF(submissions_df, glueContext, "submissions")

    glueContext.write_dynamic_frame.from_options(
        frame=submissions,
        connection_type="s3",
        connection_options={
            "path": f"s3://{args['s3_endpoint']}/platform/gc-forms/processed-data/submissions"
        },
        format="parquet",
    )

    logger.info("Completed writing submissions data to S3")

else:
    logger.info("No submissions to write to S3")


# ------- Step 6 -------
# Write attachment information to S3.

if attachment_rows:

    attachments_schema = StructType(
        [
            StructField("submission_id", StringType(), True),
            StructField("file_id", StringType(), True),
            StructField("file_size", LongType(), True),
        ]
    )

    attachments_df = spark.createDataFrame(
        attachment_rows, schema=attachments_schema
    ).withColumn("timestamp", spark_current_timestamp)

    attachments = DynamicFrame.fromDF(attachments_df, glueContext, "attachments")

    glueContext.write_dynamic_frame.from_options(
        frame=attachments,
        connection_type="s3",
        connection_options={
            "path": f"s3://{args['s3_endpoint']}/platform/gc-forms/processed-data/submissions_files"
        },
        format="parquet",
    )

    logger.info("Completed writing attachment data to S3")

else:
    logger.info("No attachments to write to S3")


# ------- Final Step -------
# Commit job.

logger.info("Completed ETL of Submissions Cloudwatch data")

job.commit()
