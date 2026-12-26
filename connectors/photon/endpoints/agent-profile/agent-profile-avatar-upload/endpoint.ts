import { z } from "zod";
import { defineEndpoint } from "@shared/core";

/** `POST /v1/projects/-/agent-profile/avatar/uploads` */
export default defineEndpoint({
    meta: {
        displayName: "Start Avatar Upload",
        summary: "Get a ten-minute upload form for a new agent avatar.",
        description:
            "Get a presigned form for a JPEG, PNG or WebP image up to 5 MB. " +
            "Post every `formFields` entry and then the file to `uploadUrl` " +
            "as multipart/form-data, then call /agent-profile/avatar-commit " +
            "with the `uploadId`.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/agent-profile/create-agent-avatar-upload",
        categories: ["agentic-messaging"],
        notes: [
            "The form is a live credential for ten minutes; do not share it.",
        ],
    },
    endpoint: "/agent-profile/avatar-upload",
    request: {
        method: "POST",
        path: "/v1/projects/-/agent-profile/avatar/uploads",
    },
    input: {
        schema: {
            body: z.object({
                contentType: z.enum(["image/jpeg", "image/png", "image/webp"])
                    .describe("The type of the image you will upload."),
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
