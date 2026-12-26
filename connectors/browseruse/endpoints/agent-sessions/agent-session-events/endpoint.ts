import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zSessionPath } from "../../../schema/common.ts";

/**
 * `GET /runs/{run_id}/events` - what the agent did, step by step. The gate
 * is the session: the run read is its latest one, or the `runId` asked for
 * once upstream confirms that it belongs to this session.
 */
export default defineEndpoint({
    meta: {
        displayName: "List Agent Run Steps",
        summary:
            "See what a browser agent did, step by step: pages, actions and tool outputs.",
        description: "Read the events of an agent run in order: the actions " +
            "it took, pages it visited, tool outputs and the live view link " +
            "of its browser. Works while the run is still going; pass " +
            "`nextAfter` back as `after` to get only what is new.",
        docsUrl: "https://docs.browser-use.com/cloud/agent/observability",
        categories: ["browser-automation"],
        notes: [
            "Without `runId`, the session's latest run.",
            "A live view link lets whoever has it control the browser; do " +
            "not share it.",
        ],
    },
    endpoint: "/agent-sessions/events",
    request: { method: "GET", path: "/api/v4/sessions/{sessionId}" },
    input: {
        schema: {
            pathParams: zSessionPath,
            queryParams: z.object({
                runId: z.string().min(1).describe(
                    "A run of this session (`runId` from /agent/run).",
                ).optional(),
                limit: z.number().int().min(1).describe(
                    "The most events returned. Default 200.",
                ).optional(),
                after: z.number().int().min(0).describe(
                    "Only events after this event id.",
                ).optional(),
                include_output: z.boolean().describe(
                    "Include tool outputs. Default true.",
                ).optional(),
            }).strict(),
        },
    },
    resources: {
        reads: [{
            id: "browseruse/agent-session",
            key: "$.pathParams.sessionId",
        }],
    },
    lifecycle: {
        start: async ({ data, utils }) => {
            const $ = utils.json;
            const { runId, ...paging } = (data.input.queryParams ??
                {}) as Record<string, string | number | boolean>;
            const sessionId = String(data.resources?.sessionId?.externalId);
            const head = await utils.http({
                method: "GET",
                ...(runId === undefined ? { url: data.request.url } : {
                    path: "/api/v4/runs/" +
                        encodeURIComponent(String(runId)),
                }),
            });
            if (head.status < 200 || head.status >= 300) {
                return {
                    kind: "COMPLETED",
                    httpStatus: head.status,
                    output: head.body,
                };
            }
            if ($.str(head.body, "$.sessionId") !== sessionId) {
                return {
                    kind: "COMPLETED",
                    httpStatus: 404,
                    output: { detail: "Run not found in this session" },
                };
            }
            const res = await utils.http({
                method: "GET",
                path: "/api/v4/runs/" + encodeURIComponent(
                    runId === undefined
                        ? $.str(head.body, "$.latestRunId")
                        : String(runId),
                ) + "/events",
                queryParams: Object.fromEntries(
                    Object.entries(paging).map((
                        [key, value],
                    ) => [key, String(value)]),
                ),
            });
            return {
                kind: "COMPLETED",
                httpStatus: res.status,
                output: res.body,
            };
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
