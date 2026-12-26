import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zSessionPath } from "../../../schema/common.ts";

/**
 * The browseruse/agent-session RELEASES anchor. The run cancels the active
 * turn, so the model stops spending now. Stopping the browser and deleting
 * the session is the resource's release op, which first waits for the
 * browser's final proxy bill.
 */
export default defineEndpoint({
    meta: {
        displayName: "End Agent Session",
        summary:
            "End an agent conversation you own: stop its run and browser, and delete it.",
        description: "Cancel whatever the agent is doing, stop its browser " +
            "and delete the session. It can no longer be continued, and its " +
            "share link stops working. Browser time and proxy traffic not " +
            "yet charged are settled.",
        docsUrl: "https://docs.browser-use.com/cloud/agent/sessions",
        categories: ["browser-automation"],
        notes: [
            "A browser closes by itself about 2 minutes after the last run, " +
            "so an idle session costs nothing; release it to delete it.",
        ],
    },
    endpoint: "/agent-sessions/release",
    request: { method: "GET", path: "/api/v4/sessions/{sessionId}" },
    input: { schema: { pathParams: zSessionPath } },
    resources: {
        releases: [{
            id: "browseruse/agent-session",
            key: "$.pathParams.sessionId",
        }],
    },
    lifecycle: {
        start: async ({ data, utils }) => {
            const $ = utils.json;
            const sessionId = String(data.resources?.sessionId?.externalId);
            const session = await utils.request();
            if (session.status === 404) {
                return {
                    kind: "COMPLETED",
                    httpStatus: 200,
                    output: { sessionId, released: true },
                };
            }
            if (session.status < 200 || session.status >= 300) {
                return {
                    kind: "COMPLETED",
                    httpStatus: session.status,
                    output: session.body,
                };
            }
            if (
                ["queued", "dispatching", "running"].includes(
                    $.str(session.body, "$.status"),
                )
            ) {
                const cancel = await utils.http({
                    method: "POST",
                    path: "/api/v4/runs/" +
                        encodeURIComponent(
                            $.str(session.body, "$.latestRunId"),
                        ) + "/cancel",
                });
                if (cancel.status < 200 || cancel.status >= 300) {
                    return {
                        kind: "COMPLETED",
                        httpStatus: cancel.status,
                        output: cancel.body,
                    };
                }
            }
            return {
                kind: "COMPLETED",
                httpStatus: 200,
                output: { sessionId, released: true },
            };
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
