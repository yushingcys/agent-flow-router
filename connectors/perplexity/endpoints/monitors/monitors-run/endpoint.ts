import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zMonitorPath } from "../../../schema/monitors.ts";

/** `POST /v1/monitors/{monitor_id}/run`. */
export default defineEndpoint({
    meta: {
        displayName: "Run Web Monitor Now",
        summary: "Queue one extra run of a monitor.",
        description:
            "Queue a manual run of one of your active monitors and get it back at once with status queued. Read its result with /v1/monitors/{monitor_id}/runs/{run_id}, using the returned id.",
        docsUrl: "https://docs.perplexity.ai/api-reference/monitors-run-post",
        categories: ["web-search", "web-scraping"],
        notes: [
            "The run bills like a scheduled one: $0.001 per succeeded search run or page fetched.",
            "409 run_in_progress names the run already queued or running; 409 invalid_state means the monitor is paused.",
        ],
    },
    request: { method: "POST", path: "/v1/monitors/{monitor_id}/run" },
    input: { schema: { pathParams: zMonitorPath } },
    resources: {
        uses: [{ id: "perplexity/monitor", key: "$.pathParams.monitor_id" }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
