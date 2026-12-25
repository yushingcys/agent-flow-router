import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zMonitorPath } from "../../../schema/monitors.ts";

/** `GET /v1/monitors/{monitor_id}`. */
export default defineEndpoint({
    meta: {
        displayName: "Get Web Monitor",
        summary: "Read a monitor's configuration, status and last run.",
        description:
            "Read one of your monitors: targets, goal, schedule, status (active or paused, with the reason it was paused), the next scheduled run, the run in progress and the last finished run.",
        docsUrl: "https://docs.perplexity.ai/api-reference/monitors-get",
        categories: ["web-search", "web-scraping"],
    },
    request: { method: "GET", path: "/v1/monitors/{monitor_id}" },
    input: { schema: { pathParams: zMonitorPath } },
    resources: {
        reads: [{ id: "perplexity/monitor", key: "$.pathParams.monitor_id" }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
