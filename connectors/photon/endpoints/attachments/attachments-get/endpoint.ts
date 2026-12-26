import { z } from "zod";
import { defineEndpoint } from "@shared/core";
import { zAttachmentId } from "../../../schema/common.ts";

/** `GET /v1/projects/-/attachments/{attachmentId}` */
export default defineEndpoint({
    meta: {
        displayName: "Get Attachment Details",
        summary: "Read a file's name, type and size.",
        description: "Read the details of one file by its id.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/attachments/get-attachment",
        categories: ["agentic-messaging"],
    },
    endpoint: "/attachments/get",
    request: {
        method: "GET",
        path: "/v1/projects/-/attachments/{attachmentId}",
    },
    input: {
        schema: {
            pathParams: z.object({ attachmentId: zAttachmentId }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
