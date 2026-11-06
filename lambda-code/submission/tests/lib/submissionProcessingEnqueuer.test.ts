import { SendMessageCommand, SQSClient } from "@aws-sdk/client-sqs";
import { mockClient } from "aws-sdk-client-mock";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { enqueueDelayedSubmissionProcessingRequest } from "../../src/lib/submissionProcessingEnqueuer.ts";

const sqsMock = mockClient(SQSClient);

const baselineSubmissionId = "fcb942d7-f114-4764-9c3d-1d7f6aca3cd4";

describe("submissionProcessingEnqueuer", () => {
  describe("enqueueDelayedSubmissionProcessingRequest", () => {
    beforeAll(() => {
      vi.stubEnv("SQS_URL", "sqs_queue_name");
    });

    afterEach(() => {
      sqsMock.reset();
    });

    it("enqueues delayed submission processing request with success", async () => {
      const submissionProcessingRequestId = "aff76b0c-20bd-4a66-9026-b9e0fde22a2d";
      sqsMock.on(SendMessageCommand).resolves({
        MessageId: submissionProcessingRequestId,
      });

      const result = await enqueueDelayedSubmissionProcessingRequest(baselineSubmissionId).run();

      expect(result.isRight()).toBe(true);
      expect(result.extract()).toEqual({ submissionProcessingRequestId });
      expect(sqsMock).toHaveReceivedCommandWith(SendMessageCommand, {
        MessageBody: JSON.stringify({ submissionID: baselineSubmissionId }),
        DelaySeconds: 5,
        QueueUrl: "sqs_queue_name",
      });
    });

    it("returns an error when the 'JSON.stringify' operation fails", async () => {
      const customError = new Error("custom error");
      vi.spyOn(JSON, "stringify").mockImplementationOnce(() => {
        throw customError;
      });

      const result = await enqueueDelayedSubmissionProcessingRequest(baselineSubmissionId).run();

      expect(result.isLeft()).toBe(true);
      expect(result.extract()).toEqual(new Error("Failed to enqueue delayed submission processing request", { cause: customError }));
    });

    it("returns an error when the 'SendMessageCommand' operation returned an undefined 'MessageId'", async () => {
      sqsMock.on(SendMessageCommand).resolves({});

      const result = await enqueueDelayedSubmissionProcessingRequest(baselineSubmissionId).run();

      expect(result.isLeft()).toBe(true);
      expect(result.extract()).toEqual(new Error("Failed to enqueue delayed submission processing request", { cause: new Error("MessageId is undefined") }));
    });

    it("returns an error when the 'SendMessageCommand' operation fails", async () => {
      const customError = new Error("SendMessageCommand error");
      sqsMock.on(SendMessageCommand).rejects(customError);

      const result = await enqueueDelayedSubmissionProcessingRequest(baselineSubmissionId).run();

      expect(result.isLeft()).toBe(true);
      expect(result.extract()).toEqual(new Error("Failed to enqueue delayed submission processing request", { cause: customError }));
    });
  });
});
