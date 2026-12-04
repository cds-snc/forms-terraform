import { DynamoDBDocument, PutCommand } from "@aws-sdk/lib-dynamodb";
import { mockClient } from "aws-sdk-client-mock";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { type ProcessableSubmission, saveProcessableSubmission } from "../../src/lib/processableSubmissionStore.ts";

const mocks = vi.hoisted(() => ({
  createHash: vi.fn(),
}));

vi.mock("node:crypto", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:crypto")>();

  mocks.createHash.mockImplementation(actual.createHash);

  return {
    ...actual,
    createHash: mocks.createHash,
  };
});

const dynamodbMock = mockClient(DynamoDBDocument);

const baselineProcessableSubmission: ProcessableSubmission = {
  id: "fcb942d7-f114-4764-9c3d-1d7f6aca3cd4",
  associatedFormId: "cmx7xmuwy000006kx737dau2j",
  language: "en",
  securityAttribute: "Unclassified",
  version: 3,
  responses: { 1: "firstResponse", 2: "secondResponse" },
};

describe("processableSubmissionStore", () => {
  describe("saveProcessableSubmission", () => {
    beforeAll(() => {
      vi.stubEnv("DYNAMODB_RELIABILITY_QUEUE_TABLE_NAME", "dynamodb_table_name");
      vi.setSystemTime(new Date("2026-08-08T08:08:08.888Z"));
    });

    afterEach(() => {
      dynamodbMock.reset();
    });

    it("saves baseline processable submission with success", async () => {
      dynamodbMock.on(PutCommand).resolves({});

      const result = await saveProcessableSubmission(baselineProcessableSubmission).run();

      expect(result.isRight()).toBe(true);
      expect(dynamodbMock).toHaveReceivedCommandWith(PutCommand, {
        TableName: "dynamodb_table_name",
        Item: {
          CreatedAt: 1786176488888,
          FormData: '{"responses":{"1":"firstResponse","2":"secondResponse"}}',
          FormID: "cmx7xmuwy000006kx737dau2j",
          FormSubmissionHash: "c2225caf1d91bddb29f4a1bc10db474a",
          FormSubmissionLanguage: "en",
          HasFileKeys: 0,
          SecurityAttribute: "Unclassified",
          SendReceipt: "unknown",
          SubmissionID: "fcb942d7-f114-4764-9c3d-1d7f6aca3cd4",
          Version: 3,
        },
      });
    });

    it("saves processable submission with defined 'attachmentS3AccessKeys' property with success", async () => {
      dynamodbMock.on(PutCommand).resolves({});

      const attachmentS3AccessKeys = ["firstAttachmentS3AccessKey", "secondAttachmentS3AccessKey"];

      const result = await saveProcessableSubmission({ ...baselineProcessableSubmission, attachmentS3AccessKeys }).run();

      expect(result.isRight()).toBe(true);
      expect(dynamodbMock).toHaveReceivedCommandWith(PutCommand, {
        Item: expect.objectContaining({
          HasFileKeys: 1,
          FileKeys: JSON.stringify(attachmentS3AccessKeys),
        }),
      });
    });

    it("saves processable submission with defined 'notificationId' property with success", async () => {
      dynamodbMock.on(PutCommand).resolves({});

      const notificationId = "b897cad0-2254-4084-b5c8-6b279917029f";

      const result = await saveProcessableSubmission({ ...baselineProcessableSubmission, notificationId }).run();

      expect(result.isRight()).toBe(true);
      expect(dynamodbMock).toHaveReceivedCommandWith(PutCommand, {
        Item: expect.objectContaining({
          NotificationID: notificationId,
        }),
      });
    });

    it("returns an error when the 'createHash' operation fails", async () => {
      const customError = new Error("createHash error");
      mocks.createHash.mockImplementationOnce(() => {
        throw customError;
      });

      const result = await saveProcessableSubmission(baselineProcessableSubmission).run();

      expect(result.isLeft()).toBe(true);
      expect(result.extract()).toEqual(new Error("Failed to save processable submission", { cause: customError }));
    });

    it("returns an error when the 'JSON.stringify' operation fails", async () => {
      const customError = new Error("JSON.stringify error");
      vi.spyOn(JSON, "stringify").mockImplementationOnce(() => {
        throw customError;
      });

      const result = await saveProcessableSubmission(baselineProcessableSubmission).run();

      expect(result.isLeft()).toBe(true);
      expect(result.extract()).toEqual(new Error("Failed to save processable submission", { cause: customError }));
    });

    it("returns an error when the 'PutCommand' operation fails", async () => {
      const customError = new Error("PutCommand error");
      dynamodbMock.on(PutCommand).rejects(customError);

      const result = await saveProcessableSubmission(baselineProcessableSubmission).run();

      expect(result.isLeft()).toBe(true);
      expect(result.extract()).toEqual(new Error("Failed to save processable submission", { cause: customError }));
    });
  });
});
