import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `slovenian-company-data`, EUR 0.05. */
export default defineEndpoint({
    meta: {
        displayName: "Slovenian Company Data",
        summary:
            "Look up a Slovenian company in the Slovenian Business Register (PRS). Returns registration number, full name, legal form, registering authority and address.",
        description:
            "Look up a Slovenian company in the Slovenian Business Register (PRS). Returns registration number, full name, legal form, registering authority and address. Source: Poslovni register Slovenije via data.gov.si CKAN datastore (resource beb70929-3d0d-41c6-9af2-25d525d906d3) - CC-BY 4.0; attribution: Poslovni register Slovenije, AGENCIJA REPUBLIKE SLOVENIJE ZA JAVNOPRAVNE EVIDENCE IN STORITVE.",
        categories: ["company-enrichment"],
    },
    endpoint: "/x402/v2/slovenian-company-data",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "slovenian-company-data",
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
