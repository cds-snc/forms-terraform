import { Either, Maybe } from "purify-ts";

export type Attachment = {
  id: string;
  name: string;
  size: number;
};

export type AttachmentWithAssociatedChecksum = Attachment & {
  checksum: string;
};

export function findAttachmentsInResponses(responses: Record<string, unknown>): Maybe<Attachment[]> {
  function isAttachment(value: unknown): value is Attachment {
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
      return false;
    }

    const object = value as Record<string, unknown>;

    return typeof object.id === "string" && typeof object.name === "string" && typeof object.size === "number";
  }

  function searchForAttachments(value: unknown): Attachment[] {
    if (isAttachment(value)) {
      return [value];
    }

    if (Array.isArray(value)) {
      return value.flatMap(searchForAttachments);
    }

    if (value !== null && typeof value === "object") {
      return Object.values(value).flatMap(searchForAttachments);
    }

    return [];
  }

  return Maybe.fromPredicate((attachments) => attachments.length > 0, searchForAttachments(responses));
}

export function associateAttachmentWithCorrespondingChecksum(attachments: Attachment[], attachmentChecksums: Record<string, string>): Either<Error, AttachmentWithAssociatedChecksum[]> {
  return Either.encase(() =>
    attachments.map((attachment) => {
      const checksum = attachmentChecksums[attachment.id];

      if (checksum === undefined) {
        throw new Error(`Could not find any content MD5 checksum associated to attachment ID: ${attachment.id}`);
      }

      return { ...attachment, checksum };
    }),
  );
}
