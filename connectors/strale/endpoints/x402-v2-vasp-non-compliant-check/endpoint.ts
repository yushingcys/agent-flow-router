import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `vasp-non-compliant-check`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "VASP Non-Compliant Check",
        summary:
            "Check whether a crypto-asset service provider is on ESMA's list of non-compliant entities under MiCA.",
        description:
            "Check whether a crypto-asset service provider is on ESMA's list of non-compliant entities under MiCA. Source: ESMA Interim MiCA Register (CASPS.csv and NCASP.csv, esma.europa.eu).",
        categories: ["onchain-data"],
    },
    endpoint: "/x402/v2/vasp-non-compliant-check",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "vasp-non-compliant-check",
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
