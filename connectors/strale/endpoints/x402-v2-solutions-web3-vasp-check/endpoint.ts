import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/solutions/web3-vasp-check/execute, EUR 0.51. */
export default defineEndpoint({
    meta: {
        displayName: "Web3 VASP Compliance Check",
        summary:
            "Before interacting with a crypto service provider, verify they're licensed under EU MiCA regulation. Checks the ESMA register of authorized CASPs, the non-compliant entity list, sanctions status, and domain reputation.",
        description:
            "Before interacting with a crypto service provider, verify they're licensed under EU MiCA regulation. Checks the ESMA register of authorized CASPs, the non-compliant entity list, sanctions status, and domain reputation. Bundles: vasp-verify, vasp-non-compliant-check, sanctions-check, domain-reputation.",
        categories: ["compliance"],
    },
    endpoint: "/x402/v2/solutions/web3-vasp-check",
    request: { method: "POST", path: "/v1/solutions/web3-vasp-check/execute" },
    timeouts: { requestMs: 290_000, runMs: 300_000 },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: { inputs: data.input.body ?? {}, max_price_cents: 51 },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.51 },
        },
    },
});
