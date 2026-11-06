import type { EmailAttachment } from "@gcforms/connectors";
import type { FormProperties } from "@gcforms/types";
import { EitherAsync, Left, Right } from "purify-ts";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { buildEmailMarkdownContent } from "../../src/lib/emailContentBuilder.ts";
import { type EmailProcessableSubmission, handleWithEmailPipeline } from "../../src/lib/emailPipeline.ts";
import type { Email } from "../../src/lib/formTemplateStorage.ts";

const mocks = vi.hoisted(() => ({
  sendEmail: vi.fn(),
  createConnector: vi.fn(),
  buildEmailMarkdownContent: vi.fn(),
  markAsProcessed: vi.fn(),
  retrieveAttachmentContent: vi.fn(),
}));

vi.mock("@gcforms/connectors", () => ({
  GCNotifyConnector: {
    defaultUsingApiKeyFromAwsSecret: mocks.createConnector,
  },
}));

vi.mock("../../src/lib/emailContentBuilder.ts", () => ({
  buildEmailMarkdownContent: mocks.buildEmailMarkdownContent,
}));

vi.mock("../../src/lib/processableSubmissionStorage.ts", () => ({
  markProcessableSubmissionAsProcessedByEmailPipeline: mocks.markAsProcessed,
}));

vi.mock("../../src/lib/submissionAttachmentsStorage.ts", () => ({
  retrieveSubmissionAttachementContentAsBase64FromTemporaryStorage: mocks.retrieveAttachmentContent,
}));

const rightAsync = <T>(value: T): EitherAsync<Error, T> => EitherAsync.liftEither(Right(value));

const leftAsync = <T>(error: Error): EitherAsync<Error, T> => EitherAsync.liftEither(Left(error));

const createProcessableSubmission = (overrides: Partial<EmailProcessableSubmission> = {}): EmailProcessableSubmission => ({
  id: "submission-123",
  createdAt: new Date("2026-12-03T15:00:00.000Z").getTime(),
  language: "en",
  responsesAsJson: "{}",
  ...overrides,
});

const createFormTemplate = (overrides: Record<string, unknown> = {}): FormProperties =>
  ({
    titleEn: "English form title",
    titleFr: "Titre du formulaire",
    layout: [],
    elements: [],
    ...overrides,
  }) as unknown as FormProperties;

const createEmail = (overrides: Record<string, unknown> = {}): Email =>
  ({
    address: "recipient@example.com",
    subjectEn: "English email subject",
    subjectFr: "Sujet du courriel",
    ...overrides,
  }) as Email;

const createEmailAttachment = (overrides: Partial<EmailAttachment> = {}): EmailAttachment => ({
  fileName: "document.pdf",
  base64EncodedFile: "ZmlsZSBjb250ZW50",
  ...overrides,
});

describe("handleWithEmailPipeline", () => {
  const submission = createProcessableSubmission();
  const formTemplate = createFormTemplate();
  const email = createEmail();

  beforeEach(() => {
    vi.clearAllMocks();

    vi.stubEnv("TEMPLATE_ID", "template-123");

    mocks.sendEmail.mockResolvedValue(undefined);

    mocks.createConnector.mockResolvedValue({
      sendEmail: mocks.sendEmail,
    });

    mocks.buildEmailMarkdownContent.mockReturnValue("# Submission received\n\nForm response");

    mocks.markAsProcessed.mockReturnValue(rightAsync(undefined));

    mocks.retrieveAttachmentContent.mockImplementation(() => rightAsync("ZmlsZSBjb250ZW50"));
  });

  describe("email generation", () => {
    it("should generate an English email subject using the configured email subject", async () => {
      const result = await handleWithEmailPipeline(submission, formTemplate, email).run();

      expect(result.isRight()).toBe(true);

      expect(buildEmailMarkdownContent).toHaveBeenCalledWith({
        emailSubject: "English email subject",
        formTemplate,
        submission: {
          id: submission.id,
          createdAt: submission.createdAt,
          language: submission.language,
          responsesAsJson: submission.responsesAsJson,
        },
      });
    });

    it("should generate a French email subject using the configured email subject", async () => {
      const frenchSubmission = createProcessableSubmission({
        language: "fr",
      });

      const result = await handleWithEmailPipeline(frenchSubmission, formTemplate, email).run();

      expect(result.isRight()).toBe(true);

      expect(buildEmailMarkdownContent).toHaveBeenCalledWith({
        emailSubject: "Sujet du courriel",
        formTemplate,
        submission: {
          id: frenchSubmission.id,
          createdAt: frenchSubmission.createdAt,
          language: frenchSubmission.language,
          responsesAsJson: frenchSubmission.responsesAsJson,
        },
      });
    });

    it("should fall back to the English form title when the English email subject is undefined", async () => {
      const emailWithoutEnglishSubject = createEmail({
        subjectEn: undefined,
      });

      const result = await handleWithEmailPipeline(submission, formTemplate, emailWithoutEnglishSubject).run();

      expect(result.isRight()).toBe(true);

      expect(buildEmailMarkdownContent).toHaveBeenCalledWith(
        expect.objectContaining({
          emailSubject: "English form title",
        }),
      );
    });

    it("should fall back to the French form title when the French email subject is undefined", async () => {
      const frenchSubmission = createProcessableSubmission({
        language: "fr",
      });

      const emailWithoutFrenchSubject = createEmail({
        subjectFr: undefined,
      });

      const result = await handleWithEmailPipeline(frenchSubmission, formTemplate, emailWithoutFrenchSubject).run();

      expect(result.isRight()).toBe(true);

      expect(buildEmailMarkdownContent).toHaveBeenCalledWith(
        expect.objectContaining({
          emailSubject: "Titre du formulaire",
        }),
      );
    });

    it("should pass the generated email body to GC Notify", async () => {
      const result = await handleWithEmailPipeline(submission, formTemplate, email).run();

      expect(result.isRight()).toBe(true);

      expect(mocks.sendEmail).toHaveBeenCalledWith(
        email.address,
        expect.objectContaining({
          placeholders: {
            subject: "English email subject",
            formResponse: "# Submission received\n\nForm response",
          },
        }),
        submission.id,
      );
    });

    it("should use the default template ID when TEMPLATE_ID is undefined", async () => {
      vi.stubEnv("TEMPLATE_ID", undefined);

      const result = await handleWithEmailPipeline(submission, formTemplate, email).run();

      expect(result.isRight()).toBe(true);

      expect(mocks.sendEmail).toHaveBeenCalledWith(
        email.address,
        expect.objectContaining({
          templateId: "n/a",
        }),
        submission.id,
      );
    });
  });

  describe("email delivery", () => {
    it("should send an email to the configured recipient", async () => {
      const result = await handleWithEmailPipeline(submission, formTemplate, email).run();

      expect(result.isRight()).toBe(true);

      expect(mocks.sendEmail).toHaveBeenCalledOnce();

      expect(mocks.sendEmail).toHaveBeenCalledWith("recipient@example.com", expect.any(Object), "submission-123");
    });

    it("should send the configured template ID and placeholders to GC Notify", async () => {
      const result = await handleWithEmailPipeline(submission, formTemplate, email).run();

      expect(result.isRight()).toBe(true);

      expect(mocks.sendEmail).toHaveBeenCalledWith(
        email.address,
        {
          templateId: "template-123",
          placeholders: {
            subject: "English email subject",
            formResponse: "# Submission received\n\nForm response",
          },
          attachments: undefined,
        },
        submission.id,
      );
    });

    it("should return a Left when GC Notify fails to send the email", async () => {
      const sendError = new Error("GC Notify delivery failed");

      mocks.sendEmail.mockRejectedValue(sendError);

      const result = await handleWithEmailPipeline(submission, formTemplate, email).run();

      expect(result.isLeft()).toBe(true);
      expect(mocks.markAsProcessed).not.toHaveBeenCalled();
    });

    it("should not mark the submission as processed when GC Notify fails", async () => {
      mocks.sendEmail.mockRejectedValue(new Error("GC Notify delivery failed"));

      await handleWithEmailPipeline(submission, formTemplate, email).run();

      expect(mocks.markAsProcessed).not.toHaveBeenCalled();
    });
  });

  describe("submission processing", () => {
    it("should mark the submission as processed after successfully sending the email", async () => {
      const result = await handleWithEmailPipeline(submission, formTemplate, email).run();

      expect(result.isRight()).toBe(true);

      expect(mocks.markAsProcessed).toHaveBeenCalledOnce();
      expect(mocks.markAsProcessed).toHaveBeenCalledWith(submission.id);
    });

    it("should return a Left when marking the submission as processed fails", async () => {
      const processingError = new Error("Failed to mark submission as processed");

      mocks.markAsProcessed.mockReturnValue(leftAsync(processingError));

      const result = await handleWithEmailPipeline(submission, formTemplate, email).run();

      expect(result.isLeft()).toBe(true);

      expect(mocks.sendEmail).toHaveBeenCalledOnce();
      expect(mocks.markAsProcessed).toHaveBeenCalledWith(submission.id);
    });

    it("should not attempt to mark the submission as processed when email generation fails", async () => {
      mocks.buildEmailMarkdownContent.mockImplementation(() => {
        throw new Error("Failed to generate email content");
      });

      const result = await handleWithEmailPipeline(submission, formTemplate, email).run();

      expect(result.isLeft()).toBe(true);

      expect(mocks.sendEmail).not.toHaveBeenCalled();
      expect(mocks.markAsProcessed).not.toHaveBeenCalled();
    });
  });

  describe("attachments", () => {
    it("should send an email without attachments when attachmentPaths is undefined", async () => {
      const result = await handleWithEmailPipeline(submission, formTemplate, email).run();

      expect(result.isRight()).toBe(true);

      expect(mocks.retrieveAttachmentContent).not.toHaveBeenCalled();

      expect(mocks.sendEmail).toHaveBeenCalledWith(
        email.address,
        expect.objectContaining({
          attachments: undefined,
        }),
        submission.id,
      );
    });

    it("should send an email with an empty attachment array when attachmentPaths is empty", async () => {
      const submissionWithNoAttachments = createProcessableSubmission({
        attachmentPaths: [],
      });

      const result = await handleWithEmailPipeline(submissionWithNoAttachments, formTemplate, email).run();

      expect(result.isRight()).toBe(true);

      expect(mocks.retrieveAttachmentContent).not.toHaveBeenCalled();

      expect(mocks.sendEmail).toHaveBeenCalledWith(
        email.address,
        expect.objectContaining({
          attachments: [],
        }),
        submission.id,
      );
    });

    it("should retrieve an attachment and send it to GC Notify", async () => {
      const submissionWithAttachment = createProcessableSubmission({
        attachmentPaths: ["/temporary/document.pdf"],
      });

      const result = await handleWithEmailPipeline(submissionWithAttachment, formTemplate, email).run();

      expect(result.isRight()).toBe(true);

      expect(mocks.retrieveAttachmentContent).toHaveBeenCalledOnce();

      expect(mocks.retrieveAttachmentContent).toHaveBeenCalledWith("/temporary/document.pdf");

      expect(mocks.sendEmail).toHaveBeenCalledWith(
        email.address,
        expect.objectContaining({
          attachments: [
            {
              fileName: "document.pdf",
              base64EncodedFile: "ZmlsZSBjb250ZW50",
            },
          ],
        }),
        submission.id,
      );
    });

    it("should retrieve and send multiple attachments in the same order as their paths", async () => {
      const submissionWithAttachments = createProcessableSubmission({
        attachmentPaths: ["/temporary/first.pdf", "/temporary/second.png"],
      });

      mocks.retrieveAttachmentContent.mockImplementation((attachmentPath: string) => rightAsync(attachmentPath === "/temporary/first.pdf" ? "Zmlyc3QgZmlsZQ==" : "c2Vjb25kIGZpbGU="));

      const result = await handleWithEmailPipeline(submissionWithAttachments, formTemplate, email).run();

      expect(result.isRight()).toBe(true);

      expect(mocks.retrieveAttachmentContent).toHaveBeenCalledTimes(2);

      expect(mocks.sendEmail).toHaveBeenCalledWith(
        email.address,
        expect.objectContaining({
          attachments: [
            {
              fileName: "first.pdf",
              base64EncodedFile: "Zmlyc3QgZmlsZQ==",
            },
            {
              fileName: "second.png",
              base64EncodedFile: "c2Vjb25kIGZpbGU=",
            },
          ],
        }),
        submission.id,
      );
    });

    it("should return a Left when attachment retrieval fails", async () => {
      const attachmentError = new Error("Failed to retrieve attachment");

      mocks.retrieveAttachmentContent.mockReturnValue(leftAsync(attachmentError));

      const submissionWithAttachment = createProcessableSubmission({
        attachmentPaths: ["/temporary/document.pdf"],
      });

      const result = await handleWithEmailPipeline(submissionWithAttachment, formTemplate, email).run();

      expect(result.isLeft()).toBe(true);

      expect(mocks.sendEmail).not.toHaveBeenCalled();
      expect(mocks.markAsProcessed).not.toHaveBeenCalled();
    });

    it("should wrap attachment retrieval errors with additional context", async () => {
      const attachmentError = new Error("Failed to retrieve attachment");

      mocks.retrieveAttachmentContent.mockReturnValue(leftAsync(attachmentError));

      const submissionWithAttachment = createProcessableSubmission({
        attachmentPaths: ["/temporary/document.pdf"],
      });

      const result = await handleWithEmailPipeline(submissionWithAttachment, formTemplate, email).run();

      expect(result.isLeft()).toBe(true);

      if (result.isLeft()) {
        expect(result.swap().extract().message).toBe("Failed to retrieve submission attachment names and content");

        expect(result.swap().extract().cause).toBe(attachmentError);
      }
    });

    it("should not send the email when any attachment retrieval fails", async () => {
      mocks.retrieveAttachmentContent.mockImplementation((attachmentPath: string) =>
        attachmentPath.endsWith("second.pdf") ? leftAsync(new Error("Attachment retrieval failed")) : rightAsync("ZmlsZSBjb250ZW50"),
      );

      const submissionWithAttachments = createProcessableSubmission({
        attachmentPaths: ["/temporary/first.pdf", "/temporary/second.pdf"],
      });

      await handleWithEmailPipeline(submissionWithAttachments, formTemplate, email).run();

      expect(mocks.sendEmail).not.toHaveBeenCalled();
      expect(mocks.markAsProcessed).not.toHaveBeenCalled();
    });

    it("should not mark the submission as processed when attachment retrieval fails", async () => {
      mocks.retrieveAttachmentContent.mockReturnValue(leftAsync(new Error("Attachment retrieval failed")));

      const submissionWithAttachment = createProcessableSubmission({
        attachmentPaths: ["/temporary/document.pdf"],
      });

      await handleWithEmailPipeline(submissionWithAttachment, formTemplate, email).run();

      expect(mocks.markAsProcessed).not.toHaveBeenCalled();
    });
  });
});
