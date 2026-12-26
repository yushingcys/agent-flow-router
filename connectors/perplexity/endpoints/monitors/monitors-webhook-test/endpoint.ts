import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zMonitorPath } from "../../../schema/monitors.ts";

/** `POST /v1/monitors/{monitor_id}/webhook/test`. */
export default defineEndpoint({
    meta: {
        displayName: "Test Web Monitor Webhook",
        summary: "Send one test event to a monitor's webhook.",
        description:
            "Send one signed monitor.webhook.test event to the monitor's webhook URL and learn whether your endpoint accepted it, with its HTTP status and response time.",
        docsUrl:
            "https://docs.perplexity.ai/api-reference/monitors-webhook-test-post",
        categories: ["web-search", "web-scraping"],
        notes: [
            "A monitor without a webhook answers 409 invalid_state.",
        ],
    },
    request: { method: "POST", path: "/v1/monitors/{monitor_id}/webhook/test" },
    input: { schema: { pathParams: zMonitorPath } },
    resources: {
        uses: [{ id: "perplexity/monitor", key: "$.pathParams.monitor_id" }],
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
