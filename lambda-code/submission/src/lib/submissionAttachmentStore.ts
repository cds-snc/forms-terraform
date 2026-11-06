import { createPresignedPost, type PresignedPost } from "@aws-sdk/s3-presigned-post";
import { EitherAsync } from "purify-ts";
import { s3Client } from "./awsServicesConnector.ts";
import type { AttachmentWithAssociatedChecksum } from "./submissionAttachmentUtils.ts";

const S3_MAX_FILE_SIZE_ALLOWED_IN_BYTES = 10485760; // S3 signed URL allows users to upload file up to 10 MB
const S3_SIGNED_URL_LIFETIME_IN_SECONDS = 600; // S3 signed URL gives users 10 minutes to begin uploading a file

export type AttachmentWithS3AccessKey = AttachmentWithAssociatedChecksum & {
  s3AccessKey: string;
};

export type AttachmentWithS3UploadUrl = AttachmentWithS3AccessKey & {
  s3UploadUrl: PresignedPost;
};

export function generateAttachmentS3AccessKeys(submissionId: string, attachmentWithChecksums: AttachmentWithAssociatedChecksum[]): AttachmentWithS3AccessKey[] {
  const keyPrefix = `form_attachments/${new Date().toISOString().slice(0, 10)}/${submissionId}`;
  return attachmentWithChecksums.map((attachment) => ({ ...attachment, s3AccessKey: `${keyPrefix}/${attachment.id}/${attachment.name}` }));
}

export function generateAttachmentUploadUrls(attachmentWithS3AccessKeys: AttachmentWithS3AccessKey[]): EitherAsync<Error, AttachmentWithS3UploadUrl[]> {
  return EitherAsync.all(
    attachmentWithS3AccessKeys.map((attachment) =>
      generateS3UploadUrl(attachment.s3AccessKey, attachment.checksum).map((s3UploadUrl) => {
        return { ...attachment, s3UploadUrl };
      }),
    ),
  ).mapLeft(
    (error) =>
      new Error("Failed to generate attachment upload URLs", {
        cause: error,
      }),
  );
}

function generateS3UploadUrl(key: string, contentMd5Checksum: string): EitherAsync<Error, PresignedPost> {
  const base64ContentMd5 = Buffer.from(contentMd5Checksum, "hex").toString("base64");

  return EitherAsync<Error, PresignedPost>(() =>
    createPresignedPost(s3Client, {
      Bucket: process.env.S3_RELIABILITY_FILE_STORAGE_BUCKET_NAME ?? "missing_bucket_name",
      Key: key,
      Fields: {
        acl: "bucket-owner-full-control",
        "x-amz-meta-md5": contentMd5Checksum,
        "Content-MD5": base64ContentMd5,
      },
      Conditions: [["content-length-range", 0, S3_MAX_FILE_SIZE_ALLOWED_IN_BYTES], { "Content-MD5": base64ContentMd5 }],
      Expires: S3_SIGNED_URL_LIFETIME_IN_SECONDS,
    }),
  ).mapLeft(
    (error) =>
      new Error(`Failed to generate S3 upload URL for ${key}`, {
        cause: error,
      }),
  );
}
