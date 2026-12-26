import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zMonitorPath } from "../../../schema/monitors.ts";

/** `POST /v1/monitors/{monitor_id}/pause`. */
export default defineEndpoint({
    meta: {
        displayName: "Pause Web Monitor",
        summary: "Stop a monitor's scheduled runs; keep its state.",
        description:
            "Pause one of your monitors. No run starts, so nothing bills, until you resume it; a run already in progress finishes. Its configuration and history stay.",
        docsUrl: "https://docs.perplexity.ai/api-reference/monitors-pause-post",
        categories: ["web-search", "web-scraping"],
        notes: [
            "Perplexity keeps a paused monitor's saved state for 90 days; resuming later may start from a new baseline.",
        ],
    },
    request: { method: "POST", path: "/v1/monitors/{monitor_id}/pause" },
    input: { schema: { pathParams: zMonitorPath } },
    resources: {
        uses: [{ id: "perplexity/monitor", key: "$.pathParams.monitor_id" }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
