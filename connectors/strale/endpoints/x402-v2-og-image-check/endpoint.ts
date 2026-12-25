import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `og-image-check`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Social Preview Image Check",
        summary:
            "Check a page's Open Graph and Twitter Card images: size, file size, format and alt text.",
        description:
            "Check a page's Open Graph and Twitter Card images: size, file size, format and alt text. Source: HTTP fetch (Open Graph meta tag extraction).",
        categories: ["seo"],
    },
    endpoint: "/x402/v2/og-image-check",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "og-image-check",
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
