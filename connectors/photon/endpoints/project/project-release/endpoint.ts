import { z } from "zod";
import { defineEndpoint } from "@shared/core";

/** `DELETE /v1/projects/{projectId}` - the photon/project RELEASES anchor.
 *  The one place a caller names a project, and the gate checks it. */
export default defineEndpoint({
    meta: {
        displayName: "Delete Messaging Setup",
        summary:
            "Delete this workspace's messaging: contacts, conversations, files and bot.",
        description: "Delete the workspace's messaging setup for good. Its " +
            "contacts' numbers stop working, its Telegram bot is " +
            "disconnected, and its conversations and files are no longer " +
            "available.",
        docsUrl:
            "https://photon.codes/docs/beta/api-reference/projects/delete-project",
        categories: ["agentic-messaging"],
        notes: ["Irreversible."],
    },
    endpoint: "/project/release",
    request: { method: "DELETE", path: "/v1/projects/{project}" },
    input: {
        schema: {
            pathParams: z.object({
                project: z.string().min(1).describe(
                    "`project` from /project/provision.",
                ),
            }).strict(),
        },
    },
    resources: {
        releases: [{ id: "photon/project", key: "$.pathParams.project" }],
    },
    lifecycle: {
        start: async ({ utils }) => {
            const res = await utils.request();
            return {
                kind: "COMPLETED",
                httpStatus: res.status,
                output: res.body,
            };
        },
    },
});
