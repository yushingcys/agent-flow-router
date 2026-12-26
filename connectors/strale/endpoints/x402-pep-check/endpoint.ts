import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `pep-check`, EUR 0.20 (read 2026-12-26). */
export default defineEndpoint({
    meta: {
        displayName: "PEP Check",
        summary:
            "Screen a person for potential politically exposed person matches, returning positions, countries and record sources where available.",
        description:
            "Screen a person for potential politically exposed person matches, returning positions, countries and record sources where available. Source: Dilisense consolidated PEP database (230+ territories, EU C/2023/724-aligned, RCAs included; full attribution at https://dilisense.com/en/sources/politically-exposed-persons-list).",
        categories: ["compliance"],
    },
    endpoint: "/x402/pep-check",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "pep-check",
                inputs: data.input.body ?? {},
                max_price_cents: 20,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.2 },
        },
    },
});
