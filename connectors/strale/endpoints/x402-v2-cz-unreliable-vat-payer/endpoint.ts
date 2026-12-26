import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `cz-unreliable-vat-payer`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Czech Unreliable VAT Payer Check",
        summary:
            "Check a Czech VAT number's unreliable-payer flag and published bank accounts in the Ministry of Finance records.",
        description:
            "Check a Czech VAT number's unreliable-payer flag and published bank accounts in the Ministry of Finance records. Source: MF ČR - rozhraniCRPDPH SOAP web service.",
        categories: ["compliance"],
    },
    endpoint: "/x402/v2/cz-unreliable-vat-payer",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "cz-unreliable-vat-payer",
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
