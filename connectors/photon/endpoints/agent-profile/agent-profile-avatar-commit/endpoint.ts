import { z } from "zod";
import { defineEndpoint } from "@shared/core";

/** `PUT /v1/projects/-/agent-profile/avatar` */
export default defineEndpoint({
    meta: {
        displayName: "Apply Uploaded Avatar",
        summary: "Make an uploaded image your agent's avatar.",
        description:
            "Use the image uploaded through /agent-profile/avatar-upload as " +
            "your agent's avatar.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/agent-profile/commit-agent-avatar",
        categories: ["agentic-messaging"],
    },
    endpoint: "/agent-profile/avatar-commit",
    request: { method: "PUT", path: "/v1/projects/-/agent-profile/avatar" },
    input: {
        schema: {
            body: z.object({
                uploadId: z.string().min(1).describe(
                    "`uploadId` from /agent-profile/avatar-upload.",
                ),
            }).strict(),
        },
    },
    resources: { reads: [{ id: "photon/project" }] },
});
