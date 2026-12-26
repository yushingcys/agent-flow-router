import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zSessionPath } from "../../../schema/common.ts";

/** `POST` turns the session's link on (creating it once), `PUT` with
 *  `isActive: false` turns it off; the link itself never changes. */
export default defineEndpoint({
    meta: {
        displayName: "Share Agent Session",
        summary: "Turn a public replay link for an agent session on or off.",
        description: "Get a public link to one of your agent sessions, or " +
            "switch it off again. Turning it back on restores the same link.",
        docsUrl: "https://docs.browser-use.com/cloud/agent/sessions",
        categories: ["browser-automation"],
        notes: [
            "While it is on, ANYONE with the link sees the session's tasks, " +
            "results, files and recording, without a key.",
        ],
    },
    endpoint: "/agent-sessions/share",
    request: { method: "POST", path: "/api/v4/sessions/{sessionId}/share" },
    input: {
        schema: {
            pathParams: zSessionPath,
            body: z.object({
                isActive: z.boolean().describe(
                    "true makes the session public, false stops the link.",
                ),
            }).strict(),
        },
    },
    resources: {
        uses: [{
            id: "browseruse/agent-session",
            key: "$.pathParams.sessionId",
        }],
    },
    lifecycle: {
        start: async ({ data, utils }) => {
            const res = await utils.http(
                data.input.body!.isActive
                    ? { method: "POST", url: data.request.url }
                    : {
                        method: "PUT",
                        url: data.request.url,
                        body: { isActive: false },
                    },
            );
            return {
                kind: "COMPLETED",
                httpStatus: res.status,
                output: res.body,
            };
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
