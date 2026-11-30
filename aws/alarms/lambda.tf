#
# Lambda - Notify Slack and OpsGenie
#

#tfsec:ignore:aws-lambda-enable-tracing
resource "aws_lambda_function" "notify_slack" {
  function_name = "notify-slack"
  image_uri     = "${var.ecr_repository_url_notify_slack_lambda}:latest"
  package_type  = "Image"
  role          = aws_iam_role.notify_slack_lambda.arn
  timeout       = 300
  memory_size   = 256
  architectures = ["arm64"]

  lifecycle {
    ignore_changes = [image_uri]
  }

  environment {
    variables = {
      REGION                           = var.region
      ENVIRONMENT                      = var.env
      SLACK_WEBHOOK                    = var.slack_webhook
      OPSGENIE_API_KEY                 = var.opsgenie_api_key
      IGNORED_LOGS_PARAMETER_STORE_ARN = aws_ssm_parameter.ignored_logs_for_slack.arn
    }
  }

  logging_config {
    log_format = "Text"
    log_group  = "/aws/lambda/NotifySlack"
  }

  tracing_config {
    mode = "PassThrough"
  }
}

/*
 * When implementing containerized Lambda we had to rename some of the functions.
 * In order to keep existing log groups we decided to hardcode the group name and make the Lambda write to that legacy group.
 */

resource "aws_cloudwatch_log_group" "notify_slack" {
  name              = "/aws/lambda/NotifySlack"
  kms_key_id        = var.kms_key_cloudwatch_arn
  retention_in_days = 731

  tags = var.core_tags
}

#
# Allow SNS to invoke Lambda function
#
resource "aws_lambda_permission" "notify_slack_critical" {
  statement_id  = "AllowExecutionFromSNSCriticalAlert"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.notify_slack.function_name
  principal     = "sns.amazonaws.com"
  source_arn    = var.sns_topic_alert_critical_arn
}

resource "aws_lambda_permission" "notify_slack_warning" {
  statement_id  = "AllowExecutionFromSNSWarningAlert"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.notify_slack.function_name
  principal     = "sns.amazonaws.com"
  source_arn    = var.sns_topic_alert_warning_arn
}

resource "aws_lambda_permission" "notify_slack_ok" {
  statement_id  = "AllowExecutionFromSNSOkAlert"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.notify_slack.function_name
  principal     = "sns.amazonaws.com"
  source_arn    = var.sns_topic_alert_ok_arn
}

resource "aws_lambda_permission" "notify_slack_warning_us_east" {
  statement_id  = "AllowExecutionFromSNSWarningAlertUSEast"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.notify_slack.function_name
  principal     = "sns.amazonaws.com"
  source_arn    = var.sns_topic_alert_warning_us_east_arn
}

resource "aws_lambda_permission" "notify_slack_ok_us_east" {
  statement_id  = "AllowExecutionFromSNSOkAlertUSEast"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.notify_slack.function_name
  principal     = "sns.amazonaws.com"
  source_arn    = var.sns_topic_alert_ok_us_east_arn
}

#
# IAM: Notify Slack Lambda
#
resource "aws_iam_role" "notify_slack_lambda" {
  name               = "NotifySlackLambda"
  assume_role_policy = data.aws_iam_policy_document.lambda_assume_policy.json

  tags = var.core_tags
}

data "aws_iam_policy_document" "lambda_assume_policy" {
  statement {
    effect = "Allow"
    actions = [
      "sts:AssumeRole",
    ]
    principals {
      type        = "Service"
      identifiers = ["lambda.amazonaws.com"]
    }
  }
}

resource "aws_iam_role_policy_attachment" "notify_slack_lambda_basic_access" {
  role       = aws_iam_role.notify_slack_lambda.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_iam_policy" "access_to_parameter_store" {
  name        = "access_to_parameter_store"
  path        = "/"
  description = "IAM policy for allowing access to parameter store"
  policy      = data.aws_iam_policy_document.access_to_parameter_store.json

  tags = var.core_tags
}

data "aws_iam_policy_document" "access_to_parameter_store" {
  statement {
    effect = "Allow"

    actions = [
      "ssm:GetParameter"
    ]

    resources = [
      aws_ssm_parameter.ignored_logs_for_slack.arn
    ]
  }
}

resource "aws_iam_role_policy_attachment" "access_to_parameter_store" {
  role       = aws_iam_role.notify_slack_lambda.name
  policy_arn = aws_iam_policy.access_to_parameter_store.arn
}

resource "aws_ssm_parameter" "ignored_logs_for_slack" {
  # checkov:skip=CKV2_AWS_34: no sensitive data
  # checkov:skip=CKV_AWS_337: this is not a SecureString
  name        = "/notify-slack/ignored-logs"
  description = "List of logs that should not be sent to Slack"
  type        = "String"
  value       = "[]"

  lifecycle {
    ignore_changes = [
      value,
    ]
  }

  tags = var.core_tags
}
