import type { PresignedPost } from "@aws-sdk/s3-presigned-post";
import type { Context } from "aws-lambda";
import { EitherAsyncUtils } from "common";
import { Just, Left, Nothing, Right } from "purify-ts";
import { type Version4Options, v4 } from "uuid";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { contextualLoggerMock } from "../../../vitest-setup.ts";
import { saveProcessableSubmission } from "../src/lib/processableSubmissionStore.ts";
import { type AttachmentWithS3AccessKey, type AttachmentWithS3UploadUrl, generateAttachmentS3AccessKeys, generateAttachmentUploadUrls } from "../src/lib/submissionAttachmentStore.ts";
import { type Attachment, type AttachmentWithAssociatedChecksum, associateAttachmentWithCorrespondingChecksum, findAttachmentsInResponses } from "../src/lib/submissionAttachmentUtils.ts";
import { enqueueDelayedSubmissionProcessingRequest } from "../src/lib/submissionProcessingEnqueuer.ts";
import { handler } from "../src/main.ts";

vi.mock("uuid");
vi.mock("../src/lib/submissionAttachmentUtils.ts");
vi.mock("../src/lib/submissionAttachmentStore.ts");
vi.mock("../src/lib/processableSubmissionStore.ts");
vi.mock("../src/lib/submissionProcessingEnqueuer.ts");

const uuidV4Mock = vi.mocked(v4 as (options?: Version4Options, buf?: undefined, offset?: number) => string);
const findAttachmentsInResponsesMock = vi.mocked(findAttachmentsInResponses);
const associateAttachmentWithCorrespondingChecksumMock = vi.mocked(associateAttachmentWithCorrespondingChecksum);
const generateAttachmentS3AccessKeysMock = vi.mocked(generateAttachmentS3AccessKeys);
const generateAttachmentUploadUrlsMock = vi.mocked(generateAttachmentUploadUrls);
const saveProcessableSubmissionMock = vi.mocked(saveProcessableSubmission);
const enqueueDelayedSubmissionProcessingRequestMock = vi.mocked(enqueueDelayedSubmissionProcessingRequest);

const SUBMISSION_ID = "8f6762c1-ef05-4594-a7fe-e8f6c87d1d6a";
const FORM_ID = "cmhxi3fam003rx20111btkj03";
const SUBMISSION_PROCESSING_REQUEST_ID = "a2ab90f7-0d85-4876-aa55-29abd1ee86e9";

const defaultLambdaPayload = {
  formID: FORM_ID,
  language: "en",
  responses: {
    question1: "Answer 1",
    question2: "Answer 2",
  },
  securityAttribute: "Unclassified",
};

function invokeLambdaHandler(payload: unknown = defaultLambdaPayload): Promise<unknown> {
  return handler(payload, {} as Context);
}

describe("Submission Lambda", () => {
  describe("event validation", () => {
    beforeEach(() => {
      uuidV4Mock.mockReturnValue(SUBMISSION_ID);
      findAttachmentsInResponsesMock.mockReturnValue(Nothing);
      saveProcessableSubmissionMock.mockImplementation(() => EitherAsyncUtils.rightVoid());
      enqueueDelayedSubmissionProcessingRequestMock.mockImplementation(() =>
        EitherAsyncUtils.right({
          submissionProcessingRequestId: SUBMISSION_PROCESSING_REQUEST_ID,
        }),
      );
    });

    it.each([defaultLambdaPayload])("accepts a valid payload (testing %s)", async (validPayload) => {
      await expect(invokeLambdaHandler(validPayload)).resolves.not.toThrow();
    });

    it.each([
      { formID: "not-a-cuid" },
      { language: "es" },
      { responses: undefined },
      { securityAttribute: "Secret" },
      { fileChecksums: { attachment: 123 } },
      { version: 0 },
      { version: -1 },
      { version: 1.5 },
      { notificationId: "invalid" },
    ])("rejects an invalid payload property (testing %s)", async (invalidProperty) => {
      await expect(
        invokeLambdaHandler({
          ...defaultLambdaPayload,
          ...invalidProperty,
        }),
      ).rejects.toThrow("Failed to validate lambda event");
    });

    it.each([{ fileChecksums: undefined }, { version: undefined }, { notificationId: undefined }])("accepts an omitted optional payload property (testing %s)", async (optionalProperty) => {
      await expect(
        invokeLambdaHandler({
          ...defaultLambdaPayload,
          ...optionalProperty,
        }),
      ).resolves.not.toThrow();
    });

    it.each(["en", "fr"] as const)("accepts valid language payload property value (testing %s)", async (language) => {
      await expect(invokeLambdaHandler({ ...defaultLambdaPayload, language })).resolves.not.toThrow();
    });

    it.each(["Unclassified", "Protected A", "Protected B"] as const)("accepts valid securityAttribute payload property value (testing %s)", async (securityAttribute) => {
      await expect(invokeLambdaHandler({ ...defaultLambdaPayload, securityAttribute })).resolves.not.toThrow();
    });
  });

  describe("submission common path", () => {
    beforeEach(() => {
      uuidV4Mock.mockReturnValue(SUBMISSION_ID);
      findAttachmentsInResponsesMock.mockReturnValue(Nothing);
      saveProcessableSubmissionMock.mockImplementation(() => EitherAsyncUtils.rightVoid());
      enqueueDelayedSubmissionProcessingRequestMock.mockImplementation(() =>
        EitherAsyncUtils.right({
          submissionProcessingRequestId: SUBMISSION_PROCESSING_REQUEST_ID,
        }),
      );
    });

    it("adds the submission ID and form ID to the contextual logger metadata", async () => {
      await invokeLambdaHandler();

      expect(contextualLoggerMock.addMetadata).toHaveBeenCalledWith("submissionId", SUBMISSION_ID);
      expect(contextualLoggerMock.addMetadata).toHaveBeenCalledWith("formId", FORM_ID);
    });
  });

  describe("submission with attachments", () => {
    const attachment1 = {
      id: "faf5d1cf-6590-42a6-9205-9271be59c21b",
      name: "document.pdf",
      size: 1234,
    } satisfies Attachment;

    const attachment2 = {
      id: "5c5cc55b-d38b-44ae-80ba-a9f0f715d965",
      name: "image.png",
      size: 5678,
    } satisfies Attachment;

    const attachment1WithChecksum = {
      ...attachment1,
      checksum: "0123456789abcdef0123456789abcdef",
    } satisfies AttachmentWithAssociatedChecksum;

    const attachment2WithChecksum = {
      ...attachment2,
      checksum: "abcdef0123456789abcdef0123456789",
    } satisfies AttachmentWithAssociatedChecksum;

    const attachment1WithS3AccessKey = {
      ...attachment1WithChecksum,
      s3AccessKey: `form_attachments/2026-08-08/${SUBMISSION_ID}/${attachment1.id}/${attachment1.name}`,
    } satisfies AttachmentWithS3AccessKey;

    const attachment2WithS3AccessKey = {
      ...attachment2WithChecksum,
      s3AccessKey: `form_attachments/2026-08-08/${SUBMISSION_ID}/${attachment2.id}/${attachment2.name}`,
    } satisfies AttachmentWithS3AccessKey;

    const attachment1PresignedPost = {
      url: "https://example.com/upload",
      fields: {
        key: attachment1.id,
      },
    } as PresignedPost;

    const attachment2PresignedPost = {
      url: "https://example.com/upload",
      fields: {
        key: attachment2.id,
      },
    } as PresignedPost;

    const attachmentS3UploadUrls = [
      {
        ...attachment1WithS3AccessKey,
        s3UploadUrl: attachment1PresignedPost,
      },
      {
        ...attachment2WithS3AccessKey,
        s3UploadUrl: attachment2PresignedPost,
      },
    ] as AttachmentWithS3UploadUrl[];

    const payloadWithAttachments = {
      ...defaultLambdaPayload,
      responses: {
        1: [{ id: attachment1.id, name: attachment1.name, size: attachment1.size }],
        2: [{ id: attachment2.id, name: attachment2.name, size: attachment2.size }],
      },
      fileChecksums: {
        [attachment1.id]: attachment1WithChecksum.checksum,
        [attachment2.id]: attachment2WithChecksum.checksum,
      },
    };

    beforeEach(() => {
      uuidV4Mock.mockReturnValue(SUBMISSION_ID);
      findAttachmentsInResponsesMock.mockReturnValue(Just([attachment1, attachment2]));
      associateAttachmentWithCorrespondingChecksumMock.mockReturnValue(Right([attachment1WithChecksum, attachment2WithChecksum]));
      generateAttachmentS3AccessKeysMock.mockReturnValue([attachment1WithS3AccessKey, attachment2WithS3AccessKey]);
      generateAttachmentUploadUrlsMock.mockImplementation(() => EitherAsyncUtils.right(attachmentS3UploadUrls));
      saveProcessableSubmissionMock.mockImplementation(() => EitherAsyncUtils.rightVoid());
    });

    it.each([
      {
        payload: payloadWithAttachments,
        expectedProcessableSubmission: {
          id: SUBMISSION_ID,
          associatedFormId: FORM_ID,
          language: "en",
          responses: payloadWithAttachments.responses,
          securityAttribute: "Unclassified",
          version: 1,
          attachmentS3AccessKeys: [attachment1WithS3AccessKey, attachment2WithS3AccessKey].map((i) => i.s3AccessKey),
          notificationId: undefined,
        },
      },
      {
        payload: {
          ...payloadWithAttachments,
          notificationId: "550e8400-e29b-41d4-a716-446655440000",
        },
        expectedProcessableSubmission: {
          id: SUBMISSION_ID,
          associatedFormId: FORM_ID,
          language: "en",
          responses: payloadWithAttachments.responses,
          securityAttribute: "Unclassified",
          version: 1,
          attachmentS3AccessKeys: [attachment1WithS3AccessKey, attachment2WithS3AccessKey].map((i) => i.s3AccessKey),
          notificationId: "550e8400-e29b-41d4-a716-446655440000",
        },
      },
    ])("handles submission with success: $payload", async ({ payload, expectedProcessableSubmission }) => {
      const result = await invokeLambdaHandler(payload);

      expect(contextualLoggerMock.addMetadata).toHaveBeenCalledWith("attachments", JSON.stringify([attachment1, attachment2]));
      expect(associateAttachmentWithCorrespondingChecksumMock).toHaveBeenCalledExactlyOnceWith([attachment1, attachment2], payloadWithAttachments.fileChecksums);
      expect(generateAttachmentS3AccessKeysMock).toHaveBeenCalledExactlyOnceWith(SUBMISSION_ID, [attachment1WithChecksum, attachment2WithChecksum]);
      expect(contextualLoggerMock.addMetadata).toHaveBeenCalledWith("attachments", JSON.stringify([attachment1WithS3AccessKey, attachment2WithS3AccessKey]));
      expect(generateAttachmentUploadUrlsMock).toHaveBeenCalledExactlyOnceWith([attachment1WithS3AccessKey, attachment2WithS3AccessKey]);
      expect(saveProcessableSubmissionMock).toHaveBeenCalledExactlyOnceWith(expectedProcessableSubmission);
      expect(contextualLoggerMock.log).toHaveBeenCalledWith({
        level: "info",
        message: "Submission processed successfully",
      });
      expect(result).toEqual({
        submissionId: SUBMISSION_ID,
        fileURLMap: {
          [attachment1.id]: {
            fields: {
              key: attachment1.id,
            },
            url: "https://example.com/upload",
          },
          [attachment2.id]: {
            fields: {
              key: attachment2.id,
            },
            url: "https://example.com/upload",
          },
        },
      });

      expect(enqueueDelayedSubmissionProcessingRequestMock).not.toHaveBeenCalled();
    });

    it("returns an error when the submission contains attachments but checksums are missing", async () => {
      const { fileChecksums: _, ...payloadWithoutChecksums } = payloadWithAttachments;

      await expect(invokeLambdaHandler(payloadWithoutChecksums)).rejects.toEqual(new Error("Attachments have been detected in the responses but no content MD5 checksums were provided"));

      expect(contextualLoggerMock.log).toHaveBeenCalledWith({
        level: "error",
        message: "Submission processing failed",
        error: new Error("Attachments have been detected in the responses but no content MD5 checksums were provided"),
        severityLevel: "1",
      });
    });

    it("returns an error when the 'associateAttachmentWithCorrespondingChecksum' operation fails", async () => {
      const customError = new Error("associateAttachmentWithCorrespondingChecksum error");

      associateAttachmentWithCorrespondingChecksumMock.mockImplementationOnce(() => Left(customError));

      await expect(invokeLambdaHandler(payloadWithAttachments)).rejects.toEqual(customError);

      expect(contextualLoggerMock.log).toHaveBeenCalledWith({
        level: "error",
        message: "Submission processing failed",
        error: customError,
        severityLevel: "1",
      });
    });

    it("returns an error when the 'generateAttachmentUploadUrls' operation fails", async () => {
      const customError = new Error("generateAttachmentUploadUrls error");

      generateAttachmentUploadUrlsMock.mockImplementationOnce(() => EitherAsyncUtils.left(customError));

      await expect(invokeLambdaHandler(payloadWithAttachments)).rejects.toEqual(customError);

      expect(contextualLoggerMock.log).toHaveBeenCalledWith({
        level: "error",
        message: "Submission processing failed",
        error: customError,
        severityLevel: "1",
      });
    });

    it("returns an error when the 'saveSubmission' operation fails", async () => {
      const customError = new Error("saveSubmission error");

      saveProcessableSubmissionMock.mockImplementationOnce(() => EitherAsyncUtils.left(customError));

      await expect(invokeLambdaHandler(payloadWithAttachments)).rejects.toEqual(customError);

      expect(contextualLoggerMock.log).toHaveBeenCalledWith({
        level: "error",
        message: "Submission processing failed",
        error: customError,
        severityLevel: "1",
      });
    });
  });

  describe("submission without attachments", () => {
    beforeEach(() => {
      uuidV4Mock.mockReturnValue(SUBMISSION_ID);
      findAttachmentsInResponsesMock.mockReturnValue(Nothing);
      saveProcessableSubmissionMock.mockImplementation(() => EitherAsyncUtils.rightVoid());
      enqueueDelayedSubmissionProcessingRequestMock.mockImplementation(() =>
        EitherAsyncUtils.right({
          submissionProcessingRequestId: SUBMISSION_PROCESSING_REQUEST_ID,
        }),
      );
    });

    it.each([
      {
        payload: defaultLambdaPayload,
        expectedProcessableSubmission: {
          id: SUBMISSION_ID,
          associatedFormId: FORM_ID,
          language: "en",
          responses: defaultLambdaPayload.responses,
          securityAttribute: "Unclassified",
          version: 1,
          attachmentS3AccessKeys: undefined,
          notificationId: undefined,
        },
      },
      {
        payload: {
          ...defaultLambdaPayload,
          notificationId: "550e8400-e29b-41d4-a716-446655440000",
        },
        expectedProcessableSubmission: {
          id: SUBMISSION_ID,
          associatedFormId: FORM_ID,
          language: "en",
          responses: defaultLambdaPayload.responses,
          securityAttribute: "Unclassified",
          version: 1,
          attachmentS3AccessKeys: undefined,
          notificationId: "550e8400-e29b-41d4-a716-446655440000",
        },
      },
    ])("handles submission with success: $payload", async ({ payload, expectedProcessableSubmission }) => {
      const result = await invokeLambdaHandler(payload);

      expect(saveProcessableSubmissionMock).toHaveBeenCalledExactlyOnceWith(expectedProcessableSubmission);
      expect(enqueueDelayedSubmissionProcessingRequestMock).toHaveBeenCalledExactlyOnceWith(SUBMISSION_ID);
      expect(contextualLoggerMock.addMetadata).toHaveBeenCalledWith("submissionProcessingRequestId", SUBMISSION_PROCESSING_REQUEST_ID);
      expect(contextualLoggerMock.log).toHaveBeenCalledWith({
        level: "info",
        message: "Submission processed successfully",
      });
      expect(result).toEqual({ submissionId: SUBMISSION_ID });
    });

    it("returns an error when the 'saveProcessableSubmission' operation fails", async () => {
      const customError = new Error("saveProcessableSubmission error");

      saveProcessableSubmissionMock.mockImplementationOnce(() => EitherAsyncUtils.left(customError));

      await expect(invokeLambdaHandler()).rejects.toEqual(customError);

      expect(enqueueDelayedSubmissionProcessingRequestMock).not.toHaveBeenCalled();
      expect(contextualLoggerMock.log).toHaveBeenCalledWith({
        level: "error",
        message: "Submission processing failed",
        error: customError,
        severityLevel: "1",
      });
    });

    it("returns an error when the 'enqueueDelayedSubmissionProcessingRequest' operation fails", async () => {
      const customError = new Error("enqueueDelayedSubmissionProcessingRequest error");

      enqueueDelayedSubmissionProcessingRequestMock.mockImplementationOnce(() => EitherAsyncUtils.left(customError));

      await expect(invokeLambdaHandler()).rejects.toEqual(customError);

      expect(contextualLoggerMock.log).toHaveBeenCalledWith({
        level: "error",
        message: "Submission processing failed",
        error: customError,
        severityLevel: "1",
      });
    });
  });
});
