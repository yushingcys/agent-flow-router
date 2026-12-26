import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `doi-resolve`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "DOI Resolver",
        summary:
            "Resolve a DOI to its publication details: title, authors, journal, publisher, date, volume and pages, ISSN, licence and citation count. Covers datasets too.",
        description:
            "Resolve a DOI to its publication details: title, authors, journal, publisher, date, volume and pages, ISSN, licence and citation count. Covers datasets too. Source: Crossref REST API with DataCite fallback.",
        categories: ["academic-search"],
    },
    endpoint: "/x402/v2/doi-resolve",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "doi-resolve",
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
