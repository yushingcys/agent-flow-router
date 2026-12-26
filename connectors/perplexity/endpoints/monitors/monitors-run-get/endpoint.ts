import { z } from "zod";
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zMonitorPath } from "../../../schema/monitors.ts";

/** `GET /v1/monitors/{monitor_id}/runs/{run_id}`. */
export default defineEndpoint({
    meta: {
        displayName: "Get Web Monitor Run",
        summary: "Read one run and the changes it found.",
        description:
            "Read one run of a monitor you own: its status (queued, running, succeeded, failed or skipped), the changes it kept, pages it could not read and its cost.",
        docsUrl: "https://docs.perplexity.ai/api-reference/monitors-run-get",
        categories: ["web-search", "web-scraping"],
    },
    request: { method: "GET", path: "/v1/monitors/{monitor_id}/runs/{run_id}" },
    input: {
        schema: {
            pathParams: zMonitorPath.extend({
                run_id: z.string().min(1).describe(
                    "Id of one of its runs (run_...).",
                ),
            }),
        },
    },
    resources: {
        reads: [{ id: "perplexity/monitor", key: "$.pathParams.monitor_id" }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
