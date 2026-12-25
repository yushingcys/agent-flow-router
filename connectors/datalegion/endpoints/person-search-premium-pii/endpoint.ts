import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { searchNotes, zPersonSearchBody } from "../../schema/search.ts";

/** POST /person/search billed as the Person Premium (PII) product (provider docs). */
export default defineEndpoint({
    meta: {
        displayName: "Person Premium (PII) Search",
        summary:
            "Build a list of people with exact filters or SQL (Person Premium (PII) fields).",
        description:
            "Search Data Legion people with structured filters, a SQL WHERE clause or an Elasticsearch query, and get full records back in a stable order with a total count and a cursor. Each record carries every field: the Premium profile plus emails, phones and location with confidence levels.",
        docsUrl: "https://www.datalegion.ai/docs/api-reference/person-search",
        categories: ["people-enrichment"],
        notes: [
            ...searchNotes,
            "The API key's account must hold the Person Premium (PII) product: the " +
            "response carries that account product's fields and draws " +
            "its credits.",
        ],
    },
    endpoint: "/person/search/premium/pii",
    request: { method: "POST", path: "/person/search" },
    input: { schema: { body: zPersonSearchBody.required({ limit: true }) } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "records returned",
            consumes: { credit: "person_premium_contact", amount: 1 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.body.limit },
        }),
    },
});
