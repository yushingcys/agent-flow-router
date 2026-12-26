import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `swift-message-parse`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "SWIFT Message Parser",
        summary:
            "Parse SWIFT MT103, MT940 and MT202 messages into fields: sender and receiver BIC, amount, currency and beneficiary.",
        description:
            "Parse SWIFT MT103, MT940 and MT202 messages into fields: sender and receiver BIC, amount, currency and beneficiary. Source: Algorithmic (SWIFT MT message parsing, ISO 15022).",
        categories: ["financial-data"],
    },
    endpoint: "/x402/v2/swift-message-parse",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "swift-message-parse",
                inputs: data.input.body ?? {},
                max_price_cents: 2,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
