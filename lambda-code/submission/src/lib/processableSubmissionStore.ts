import { createHash } from "node:crypto";
import { PutCommand, type PutCommandOutput } from "@aws-sdk/lib-dynamodb";
import type { DynamoDbProcessableSubmission } from "common";
import { Either, EitherAsync } from "purify-ts";
import { dynamodbClient } from "./awsServicesConnector.ts";

export type ProcessableSubmission = {
  id: string;
  associatedFormId: string;
  language: string;
  securityAttribute: string;
  version: number;
  responses: Record<string, unknown>;
  attachmentS3AccessKeys?: string[];
  notificationId?: string;
};

export function saveProcessableSubmission(submission: ProcessableSubmission): EitherAsync<Error, void> {
  return EitherAsync
    .liftEither(createMd5HashOfResponses(submission.responses)) // biome-ignore format: To help keep the chain vertically aligned
    .chain((responsesHash) =>
      EitherAsync<Error, PutCommandOutput>(() =>
        dynamodbClient.send(
          new PutCommand({
            TableName: process.env.DYNAMODB_RELIABILITY_QUEUE_TABLE_NAME,
            Item: {
              SubmissionID: submission.id,
              FormID: submission.associatedFormId,
              SendReceipt: "unknown", // We have to keep this property set to 'unknown' as it will be used by the the two submission attachments related lambda functions (file-upload-cleanup/processor)
              FormSubmissionLanguage: submission.language,
              FormData: JSON.stringify({ responses: submission.responses }), // Only adding responses in there since this is just what the Reliability lambda needs. Still have to keep it under a 'responses' JSON object to make it compatible with the current Reliability lambda (pre revamp)
              CreatedAt: Date.now(),
              SecurityAttribute: submission.securityAttribute,
              Version: submission.version,
              FormSubmissionHash: responsesHash,
              HasFileKeys: submission.attachmentS3AccessKeys !== undefined ? 1 : 0,
              ...(submission.attachmentS3AccessKeys !== undefined && {
                FileKeys: JSON.stringify(submission.attachmentS3AccessKeys),
              }),
              ...(submission.notificationId !== undefined && {
                NotificationID: submission.notificationId,
              }),
            } satisfies DynamoDbProcessableSubmission,
          }),
        ),
      ),
    )
    .void()
    .mapLeft((error) => new Error("Failed to save processable submission", { cause: error }));
}

function createMd5HashOfResponses(responses: Record<string, unknown>): Either<Error, string> {
  return Either.encase(() => createHash("md5").update(JSON.stringify(responses)).digest("hex"));
}
