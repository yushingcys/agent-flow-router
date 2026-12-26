import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `html-to-pdf`, EUR 0.10. */
export default defineEndpoint({
    meta: {
        displayName: "HTML to PDF",
        summary:
            "Turn HTML or a web page into a PDF, with the paper size, margins and orientation you choose. Returns the PDF as base64.",
        description:
            "Turn HTML or a web page into a PDF, with the paper size, margins and orientation you choose. Returns the PDF as base64. Source: Headless browser rendering via Browserless.io (HTML to PDF conversion).",
        categories: ["data-processing"],
    },
    endpoint: "/x402/v2/html-to-pdf",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "html-to-pdf",
                inputs: data.input.body ?? {},
                max_price_cents: 10,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.1 },
        },
    },
});
