import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `keyword-rank-batch`, EUR 0.20. */
export default defineEndpoint({
    meta: {
        displayName: "Keyword Rank Batch",
        summary:
            "Find one domain's Google position for up to 10 keywords in one call, scanning the top 10 results per keyword by default and up to 100.",
        description:
            "Find one domain's Google position for up to 10 keywords in one call, scanning the top 10 results per keyword by default and up to 100. Source: Serper.dev API (Google SERP, organic results).",
        categories: ["seo"],
    },
    endpoint: "/x402/v2/keyword-rank-batch",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "keyword-rank-batch",
                inputs: data.input.body ?? {},
                max_price_cents: 20,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.2 },
        },
    },
});
