import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `structured-scrape`, EUR 0.20. */
export default defineEndpoint({
    meta: {
        displayName: "Structured Page Extraction",
        summary:
            "Pull data from a page into the JSON schema you define. The page is rendered, then AI maps its content to your fields.",
        description:
            "Pull data from a page into the JSON schema you define. The page is rendered, then AI maps its content to your fields. Source: Web page scraping with rendering fallback + Claude API structured extraction.",
        categories: ["web-scraping"],
    },
    endpoint: "/x402/v2/structured-scrape",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "structured-scrape",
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
