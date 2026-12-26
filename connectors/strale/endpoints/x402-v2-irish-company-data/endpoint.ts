import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `irish-company-data`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Irish Company Data",
        summary:
            "Look up an Irish company at the CRO by number or name, with status, address, registration dates and filing details where available.",
        description:
            "Look up an Irish company at the CRO by number or name, with status, address, registration dates and filing details where available. Source: CRO Open Data Portal (opendata.cro.ie) - CKAN datastore_search API.",
        categories: ["company-enrichment"],
    },
    endpoint: "/x402/v2/irish-company-data",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "irish-company-data",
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
