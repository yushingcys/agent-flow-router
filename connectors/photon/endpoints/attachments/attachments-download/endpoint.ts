import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zAttachmentId } from "../../../schema/common.ts";

/** `GET /v1/projects/-/attachments/{attachmentId}/content` */
export default defineEndpoint({
    meta: {
        displayName: "Download Attachment",
        summary: "Download a file a person sent your agent.",
        description:
            "Get the bytes of one file, inline: a binary file as `base64` " +
            "with its `contentType`, a text file as text.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/attachments/download-attachment",
        categories: ["agentic-messaging"],
    },
    endpoint: "/attachments/download",
    request: {
        method: "GET",
        path: "/v1/projects/-/attachments/{attachmentId}/content",
    },
    input: {
        schema: {
            pathParams: z.object({ attachmentId: zAttachmentId }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
