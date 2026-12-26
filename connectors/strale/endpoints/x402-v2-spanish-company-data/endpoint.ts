import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `spanish-company-data`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Spanish Company Data",
        summary:
            "Look up a Spanish company by CIF, NIF or name in BORME-derived records, returning identity, status, current officers and recent publication acts.",
        description:
            "Look up a Spanish company by CIF, NIF or name in BORME-derived records, returning identity, status, current officers and recent publication acts. Source: OpenMercantil.es - BORME-derived register (Agencia Estatal BOE primary source), Tier-2 vendor aggregation.",
        categories: ["company-enrichment"],
        notes: [
            "Provide at least one of: `nif`, `cif`, `vat_number`, `identifier`, `company_name`, `name`, `query`, `task`.",
        ],
    },
    endpoint: "/x402/v2/spanish-company-data",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "spanish-company-data",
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
