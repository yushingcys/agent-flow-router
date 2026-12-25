import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `public-holiday-lookup`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "Public Holiday Lookup",
        summary:
            "Look up public holidays for a supported country and year, with the next upcoming one, and whether the list was checked against an official one.",
        description:
            "Look up public holidays for a supported country and year, with the next upcoming one, and whether the list was checked against an official one. Source: Holiday calendar generated from the vacanza/holidays library (MIT License).",
        categories: ["reference-data"],
    },
    endpoint: "/x402/v2/public-holiday-lookup",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "public-holiday-lookup",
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
