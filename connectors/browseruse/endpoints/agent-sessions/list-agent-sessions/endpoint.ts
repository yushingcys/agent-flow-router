import { defineEndpoint, UsageModelKind } from "@shared/core";

/** Served from the ownership window, never the project's session list. */
export default defineEndpoint({
    meta: {
        displayName: "List Your Agent Sessions",
        summary: "List the browser agent conversations you own.",
        description: "List the agent sessions this workspace opened: each " +
            "one's `sessionId`, the task that opened it and when. Send a " +
            "`sessionId` to /agent/run to continue it.",
        docsUrl: "https://docs.browser-use.com/cloud/agent/sessions",
        categories: ["browser-automation"],
    },
    endpoint: "/agent-sessions/list",
    request: { method: "GET", path: "/api/v4/sessions" },
    resources: { reads: [{ id: "browseruse/agent-session" }] },
    lifecycle: {
        start: async ({ utils }) => {
            const rows = await utils.resources.owned({
                resource: "browseruse/agent-session",
            });
            const sessions = rows.map((row) => ({
                sessionId: row.externalId,
                ...(row.data as Record<string, string>),
            }));
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: { count: sessions.length, sessions },
            };
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
