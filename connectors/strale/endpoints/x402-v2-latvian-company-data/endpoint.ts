import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `latvian-company-data`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Latvian Company Data",
        summary:
            "Look up a Latvian company by number or name, returning identity, status, address, registration date and current officers where available.",
        description:
            "Look up a Latvian company by number or name, returning identity, status, address, registration date and current officers where available. Source: Latvian Open Data Portal (data.gov.lv) - Uzņēmumu reģistra atvērtie dati CKAN datastore_search API.",
        categories: ["company-enrichment"],
    },
    endpoint: "/x402/v2/latvian-company-data",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "latvian-company-data",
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
