import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `fr-bodacc-lookup`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "French BODACC Announcements",
        summary:
            "Read a French company's BODACC announcements by SIREN, including insolvency proceedings, sales and registration changes.",
        description:
            "Read a French company's BODACC announcements by SIREN, including insolvency proceedings, sales and registration changes. Source: BODACC (Bulletin Officiel des Annonces Civiles et Commerciales).",
        categories: ["compliance"],
    },
    endpoint: "/x402/v2/fr-bodacc-lookup",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "fr-bodacc-lookup",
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
