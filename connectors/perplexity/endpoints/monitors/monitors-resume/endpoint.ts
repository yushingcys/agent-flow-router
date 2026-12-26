import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zMonitorPath } from "../../../schema/monitors.ts";

/** `POST /v1/monitors/{monitor_id}/resume`. */
export default defineEndpoint({
    meta: {
        displayName: "Resume Web Monitor",
        summary: "Restart a paused monitor.",
        description:
            "Resume one of your paused monitors: its schedule restarts from now and runs bill again. Runs missed while it was paused are not replayed.",
        docsUrl:
            "https://docs.perplexity.ai/api-reference/monitors-resume-post",
        categories: ["web-search", "web-scraping"],
        notes: [
            "A monitor that is not paused answers 409 invalid_state.",
        ],
    },
    request: { method: "POST", path: "/v1/monitors/{monitor_id}/resume" },
    input: { schema: { pathParams: zMonitorPath } },
    resources: {
        uses: [{ id: "perplexity/monitor", key: "$.pathParams.monitor_id" }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
