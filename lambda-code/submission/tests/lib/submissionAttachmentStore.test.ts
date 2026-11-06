import { createPresignedPost, type PresignedPost } from "@aws-sdk/s3-presigned-post";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { type AttachmentWithS3AccessKey, generateAttachmentS3AccessKeys, generateAttachmentUploadUrls } from "../../src/lib/submissionAttachmentStore.ts";
import type { AttachmentWithAssociatedChecksum } from "../../src/lib/submissionAttachmentUtils.ts";

vi.mock("@aws-sdk/s3-presigned-post");

const createPresignedPostMock = vi.mocked(createPresignedPost);

const attachment1 = {
  id: "faf5d1cf-6590-42a6-9205-9271be59c21b",
  name: "document.pdf",
  size: 1234,
  checksum: "0123456789abcdef0123456789abcdef",
  s3AccessKey: "form_attachments/2026-08-08/5f6ff5a7-94af-412a-8ffb-22dea3300fdb/attachment-1/document.pdf",
} satisfies AttachmentWithS3AccessKey;

const attachment2 = {
  id: "5c5cc55b-d38b-44ae-80ba-a9f0f715d965",
  name: "image.png",
  size: 5678,
  checksum: "abcdef0123456789abcdef0123456789",
  s3AccessKey: "form_attachments/2026-08-08/5f6ff5a7-94af-412a-8ffb-22dea3300fdb/attachment-2/image.png",
} satisfies AttachmentWithS3AccessKey;

describe("submissionAttachmentStore", () => {
  describe("generateAttachmentS3AccessKeys", () => {
    beforeAll(() => {
      vi.setSystemTime(new Date("2026-08-08T08:08:08.888Z"));
    });

    it("generate S3 access keys for attachments", () => {
      const attachments = [
        {
          id: "faf5d1cf-6590-42a6-9205-9271be59c21b",
          name: "document.pdf",
          size: 1234,
          checksum: "0123456789abcdef0123456789abcdef",
        },
        {
          id: "5c5cc55b-d38b-44ae-80ba-a9f0f715d965",
          name: "image.png",
          size: 5678,
          checksum: "abcdef0123456789abcdef0123456789",
        },
      ] satisfies AttachmentWithAssociatedChecksum[];

      const result = generateAttachmentS3AccessKeys("5f6ff5a7-94af-412a-8ffb-22dea3300fdb", attachments);

      expect(result).toEqual([
        {
          ...attachments[0],
          s3AccessKey: "form_attachments/2026-08-08/5f6ff5a7-94af-412a-8ffb-22dea3300fdb/faf5d1cf-6590-42a6-9205-9271be59c21b/document.pdf",
        },
        {
          ...attachments[1],
          s3AccessKey: "form_attachments/2026-08-08/5f6ff5a7-94af-412a-8ffb-22dea3300fdb/5c5cc55b-d38b-44ae-80ba-a9f0f715d965/image.png",
        },
      ]);
    });
  });

  describe("generateAttachmentUploadUrls", () => {
    it("generates upload URLs for attachments", async () => {
      const uploadUrl1 = { url: "https://example.com/upload/1", fields: {} } satisfies PresignedPost;
      const uploadUrl2 = { url: "https://example.com/upload/2", fields: {} } satisfies PresignedPost;
      createPresignedPostMock.mockResolvedValueOnce(uploadUrl1).mockResolvedValueOnce(uploadUrl2);

      const result = await generateAttachmentUploadUrls([attachment1, attachment2]).run();

      expect(result.isRight()).toBe(true);
      expect(result.extract()).toEqual([
        {
          ...attachment1,
          s3UploadUrl: uploadUrl1,
        },
        {
          ...attachment2,
          s3UploadUrl: uploadUrl2,
        },
      ]);
    });

    it("returns an error when the 'createPresignedPost' operation fails for one of the attachments", async () => {
      const customError = new Error("createPresignedPost error");
      createPresignedPostMock.mockResolvedValueOnce({ url: "https://example.com/upload/1", fields: {} }).mockRejectedValueOnce(customError);

      const result = await generateAttachmentUploadUrls([attachment1, attachment2]).run();

      expect(result.isLeft()).toBe(true);
      expect(result.extract()).toEqual(
        new Error("Failed to generate attachment upload URLs", {
          cause: new Error(`Failed to generate S3 upload URL for ${attachment2.s3AccessKey}`, { cause: customError }),
        }),
      );
    });

    it("returns an error when the 'createPresignedPost' operation fails for all attachments", async () => {
      const customError = new Error("createPresignedPost error");
      createPresignedPostMock.mockRejectedValueOnce(customError);

      const result = await generateAttachmentUploadUrls([attachment1, attachment2]).run();

      expect(result.isLeft()).toBe(true);
      expect(result.extract()).toEqual(
        new Error("Failed to generate attachment upload URLs", {
          cause: new Error(`Failed to generate S3 upload URL for ${attachment1.s3AccessKey}`, { cause: customError }),
        }),
      );
    });
  });
});
