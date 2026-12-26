import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `webhook-test-payload`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Webhook Test Payloads",
        summary:
            "Generate realistic test webhook payloads for Stripe, GitHub, Slack, Twilio, SendGrid and Shopify, with the right headers and schema.",
        description:
            "Generate realistic test webhook payloads for Stripe, GitHub, Slack, Twilio, SendGrid and Shopify, with the right headers and schema. Source: Claude API (webhook payload generation).",
        categories: ["developer-tools"],
    },
    endpoint: "/x402/v2/webhook-test-payload",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "webhook-test-payload",
                inputs: data.input.body ?? {},
                max_price_cents: 5,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.05 },
        },
    },
});
