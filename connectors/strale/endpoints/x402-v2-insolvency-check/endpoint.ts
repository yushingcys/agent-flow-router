import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `insolvency-check`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "Insolvency Check",
        summary:
            "Check a UK company for insolvency, bankruptcy or winding-up proceedings at Companies House. Returns the status and key dates.",
        description:
            "Check a UK company for insolvency, bankruptcy or winding-up proceedings at Companies House. Returns the status and key dates. Source: Companies House (UK).",
        categories: ["compliance"],
    },
    endpoint: "/x402/v2/insolvency-check",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "insolvency-check",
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
