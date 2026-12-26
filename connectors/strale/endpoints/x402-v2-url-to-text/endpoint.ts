import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `url-to-text`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "URL to Text",
        summary:
            "Get the text of a web page or a PDF quickly, without rendering JavaScript. Suits most content sites. A scanned PDF is refused.",
        description:
            "Get the text of a web page or a PDF quickly, without rendering JavaScript. Suits most content sites. A scanned PDF is refused. Source: HTTP fetch, then HTML to plain text or the text layer of a PDF.",
        categories: ["web-scraping"],
        notes: [
            "Runs the same Strale capability as `x402/url-to-text`; both x402 protocol versions are listed.",
        ],
    },
    endpoint: "/x402/v2/url-to-text",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "url-to-text",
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
