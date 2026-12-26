import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `eori-validate`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "EORI Validation",
        summary:
            "Check an EORI customs number against the EU validation service. Returns the trader's name and address when it is valid.",
        description:
            "Check an EORI customs number against the EU validation service. Returns the trader's name and address when it is valid. Source: EU EORI Validation System (European Commission DG TAXUD).",
        categories: ["data-validation"],
    },
    endpoint: "/x402/v2/eori-validate",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "eori-validate",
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
