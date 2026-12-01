resource "aws_lambda_function" "overdue_responses_confirmator" {
  function_name = "overdue-responses-confirmator"
  image_uri     = "${var.ecr_repository_lambda_urls["overdue-responses-confirmator-lambda"]}:latest"
  package_type  = "Image"
  role          = aws_iam_role.lambda.arn
  timeout       = 900
  memory_size   = 512
  architectures = ["arm64"]

  lifecycle {
    ignore_changes = [image_uri]
  }

  dynamic "vpc_config" {
    for_each = local.vpc_config
    content {
      security_group_ids = vpc_config.value.security_group_ids
      subnet_ids         = vpc_config.value.subnet_ids
    }
  }

  environment {
    variables = {
      REGION                                         = var.region
      DYNAMODB_VAULT_TABLE_NAME                      = var.dynamodb_vault_table_name
      DYNAMODB_VAULT_STATUS_CREATED_AT_V2_INDEX_NAME = var.dynamodb_vault_status_created_at_v2_index_name
    }
  }

  logging_config {
    log_format = "Text"
    log_group  = "/aws/lambda/overdue-responses-confirmator"
  }

  tracing_config {
    mode = "Active"
  }
}

/*
 * When implementing containerized Lambda we had to rename some of the functions.
 * In order to keep existing log groups we decided to hardcode the group name and make the Lambda write to that legacy group.
 */

resource "aws_cloudwatch_log_group" "overdue_responses_confirmator" {
  name              = "/aws/lambda/overdue-responses-confirmator"
  kms_key_id        = var.kms_key_cloudwatch_arn
  retention_in_days = 731

  tags = var.core_tags
}

resource "aws_iam_role" "overdue_responses_confirmator_state_machine" {
  name = "overdue-responses-confirmator-state-machine"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "states.amazonaws.com"
        }
      }
    ]
  })
}

resource "aws_iam_role_policy" "overdue_responses_confirmator_state_machine" {
  name = "overdue-responses-confirmator-state-machine-to-invoke-lambda"
  role = aws_iam_role.overdue_responses_confirmator_state_machine.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = [
          "lambda:InvokeFunction"
        ]
        Effect   = "Allow"
        Resource = aws_lambda_function.overdue_responses_confirmator.arn
      }
    ]
  })
}

resource "aws_sfn_state_machine" "overdue_responses_confirmator_state_machine" {
  # checkov:skip=CKV_AWS_285:CloudWatch execution logging is not required for this state machine
  # checkov:skip=CKV_AWS_284:X-Ray tracing is not required for this state machine

  depends_on = [
    aws_iam_role_policy.overdue_responses_confirmator_state_machine
  ]

  name     = "overdue-responses-confirmator-state-machine"
  role_arn = aws_iam_role.overdue_responses_confirmator_state_machine.arn
  type     = "STANDARD"

  definition = jsonencode({
    Comment = "Invoke the 'overdue-responses-confirmator' Lambda function once for each form identifier"

    StartAt = "ReadFormIdentifiers"

    States = {
      ReadFormIdentifiers = {
        Type           = "Map"
        ItemsPath      = "$.formIds"
        MaxConcurrency = 10

        ItemSelector = {
          "formId.$" = "$$.Map.Item.Value"
        }

        ItemProcessor = {
          ProcessorConfig = {
            Mode = "INLINE"
          }

          StartAt = "InvokeOverdueResponsesConfirmatorLambda"

          States = {
            InvokeOverdueResponsesConfirmatorLambda = {
              Type     = "Task"
              Resource = "arn:aws:states:::lambda:invoke"

              Parameters = {
                FunctionName = aws_lambda_function.overdue_responses_confirmator.arn
                "Payload.$"  = "$"
              }

              OutputPath = "$.Payload"

              Retry = [
                {
                  ErrorEquals = [
                    "Lambda.ServiceException",
                    "Lambda.AWSLambdaException",
                    "Lambda.SdkClientException",
                    "Lambda.TooManyRequestsException"
                  ]

                  IntervalSeconds = 10
                  BackoffRate     = 2
                  MaxAttempts     = 3
                }
              ]

              End = true
            }
          }
        }

        End = true
      }
    }
  })
}
