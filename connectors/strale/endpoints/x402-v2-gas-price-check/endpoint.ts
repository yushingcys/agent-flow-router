import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `gas-price-check`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "Gas Price Check",
        summary:
            "Get current Ethereum gas fees: safe, standard and fast prices in Gwei plus the base fee, from the priority fees paid over the last 20 blocks.",
        description:
            "Get current Ethereum gas fees: safe, standard and fast prices in Gwei plus the base fee, from the priority fees paid over the last 20 blocks. Source: Alchemy JSON-RPC (eth_feeHistory) on Ethereum, Polygon PoS and BNB Smart Chain.",
        categories: ["onchain-data"],
    },
    endpoint: "/x402/v2/gas-price-check",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "gas-price-check",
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
