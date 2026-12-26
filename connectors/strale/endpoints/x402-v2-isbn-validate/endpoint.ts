import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `isbn-validate`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "ISBN Validation",
        summary:
            "Check an ISBN-10 or ISBN-13 and its checksum, and convert ISBN-10 to ISBN-13.",
        description:
            "Check an ISBN-10 or ISBN-13 and its checksum, and convert ISBN-10 to ISBN-13. Source: Algorithmic validation (ISBN-10/ISBN-13 check digit calculation).",
        categories: ["data-validation"],
    },
    endpoint: "/x402/v2/isbn-validate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "isbn-validate",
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
