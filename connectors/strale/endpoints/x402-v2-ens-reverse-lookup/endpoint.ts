import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `ens-reverse-lookup`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "ENS Reverse Lookup",
        summary:
            "Find the primary ENS name for a wallet address, and confirm the name points back to it. Returns nothing when no name is set.",
        description:
            "Find the primary ENS name for a wallet address, and confirm the name points back to it. Returns nothing when no name is set. Source: Alchemy (Ethereum mainnet RPC).",
        categories: ["onchain-data"],
    },
    endpoint: "/x402/v2/ens-reverse-lookup",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "ens-reverse-lookup",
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
