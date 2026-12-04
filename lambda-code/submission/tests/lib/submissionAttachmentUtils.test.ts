import { describe, expect, it } from "vitest";
import { type Attachment, associateAttachmentWithCorrespondingChecksum, findAttachmentsInResponses } from "../../src/lib/submissionAttachmentUtils.ts";
import { submissionResponsesWithAttachmentsFixture } from "../fixtures/submissionResponsesWithAttachments.fixture.ts";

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

describe("submissionAttachmentUtils", () => {
  describe("findAttachmentsInResponses", () => {
    it.each(submissionResponsesWithAttachmentsFixture)("finds all attachments in response: $responses", ({ responses, expectedAttachments }) => {
      expect(findAttachmentsInResponses(responses).extract()).toEqual(expectedAttachments);
    });
  });

  describe("associateAttachmentWithCorrespondingChecksum", () => {
    it("associates attachments with their corresponding checksum", () => {
      const result = associateAttachmentWithCorrespondingChecksum([attachment1, attachment2], {
        [attachment1.id]: "0123456789abcdef0123456789abcdef",
        [attachment2.id]: "abcdef0123456789abcdef0123456789",
      });

      expect(result.isRight()).toBe(true);
      expect(result.extract()).toEqual([
        { ...attachment1, checksum: "0123456789abcdef0123456789abcdef" },
        { ...attachment2, checksum: "abcdef0123456789abcdef0123456789" },
      ]);
    });

    it("returns an error when an attachment has no corresponding checksum", () => {
      const result = associateAttachmentWithCorrespondingChecksum([attachment1], {});

      expect(result.isLeft()).toBe(true);
      expect(result.extract()).toEqual(new Error(`Could not find any content MD5 checksum associated to attachment ID: ${attachment1.id}`));
    });

    it("returns an error when one of multiple attachments has no corresponding checksum", () => {
      const result = associateAttachmentWithCorrespondingChecksum([attachment1, attachment2], {
        [attachment1.id]: "0123456789abcdef0123456789abcdef",
      });

      expect(result.isLeft()).toBe(true);
      expect(result.extract()).toEqual(new Error(`Could not find any content MD5 checksum associated to attachment ID: ${attachment2.id}`));
    });
  });
});
