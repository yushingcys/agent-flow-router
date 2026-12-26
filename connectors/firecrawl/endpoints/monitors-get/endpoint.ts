import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zMonitorPath } from "../../schema/monitors.ts";

/** `GET /v2/monitor/{monitorId}` - one monitor you own. */
export default defineEndpoint({
    meta: {
        displayName: "Get Monitor",
        summary: "Read a monitor's status, schedule and latest check summary.",
        description: "Read a web monitor you own: status (active or " +
            "paused), schedule, targets, goal, `nextRunAt`, `lastRunAt`, " +
            "`lastCheckSummary` (pages same, changed, new, removed, error) " +
            "and `estimatedCreditsPerMonth`. Free.",
        docsUrl:
            "https://docs.firecrawl.dev/api-reference/endpoint/monitor-get",
        categories: ["web-scraping"],
    },
    endpoint: "/monitors/{monitorId}",
    request: { method: "GET", path: "/monitor/{monitorId}" },
    input: { schema: { pathParams: zMonitorPath } },
    timeouts: { requestMs: 30_000, runMs: 60_000 },
    usage: { model: { kind: UsageModelKind.FREE } },
    resources: {
        reads: [{ id: "firecrawl/monitor", key: "$.pathParams.monitorId" }],
    },
});
