import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `french-insolvency-check`, EUR 0.08. */
export default defineEndpoint({
    meta: {
        displayName: "French Insolvency Check",
        summary:
            "Search BODACC for a French company's collective insolvency proceedings by SIREN or name, with court, date and proceeding type.",
        description:
            "Search BODACC for a French company's collective insolvency proceedings by SIREN or name, with court, date and proceeding type. Source: BODACC (Bulletin officiel des annonces civiles et commerciales, DILA / French government).",
        categories: ["compliance"],
        notes: ["Provide at least one of: `siren`, `company_name`, `task`."],
    },
    endpoint: "/x402/v2/french-insolvency-check",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "french-insolvency-check",
                inputs: data.input.body ?? {},
                max_price_cents: 8,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.08 },
        },
    },
});
