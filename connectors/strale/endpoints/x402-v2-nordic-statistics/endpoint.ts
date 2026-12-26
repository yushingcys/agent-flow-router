import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `nordic-statistics`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "Nordic Statistics",
        summary:
            "Read curated national statistics tables from Statistics Sweden, Statistics Norway and Statistics Finland.",
        description:
            "Read curated national statistics tables from Statistics Sweden, Statistics Norway and Statistics Finland. Source: SCB, SSB and Statistics Finland PxWeb APIs.",
        categories: ["government-data"],
    },
    endpoint: "/x402/v2/nordic-statistics",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "nordic-statistics",
                inputs: data.input.body ?? {},
                max_price_cents: 3,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.03 },
        },
    },
});
