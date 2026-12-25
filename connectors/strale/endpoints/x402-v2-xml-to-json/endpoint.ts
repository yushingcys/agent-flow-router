import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `xml-to-json`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "XML to JSON",
        summary:
            "Turn XML into JSON, keeping attributes (as @attr), handling CDATA and typing values.",
        description:
            "Turn XML into JSON, keeping attributes (as @attr), handling CDATA and typing values. Source: Algorithmic (format conversion, no external data).",
        categories: ["data-processing"],
    },
    endpoint: "/x402/v2/xml-to-json",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "xml-to-json",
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
