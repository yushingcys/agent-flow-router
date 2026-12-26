import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { searchNotes, zPersonSearchBody } from "../../schema/search.ts";

/** POST /person/search billed as the Person Base (No PII) product (provider docs). */
export default defineEndpoint({
    meta: {
        displayName: "Person Base (No PII) Search",
        summary:
            "Build a list of people with exact filters or SQL (Person Base (No PII) fields).",
        description:
            "Search Data Legion people with structured filters, a SQL WHERE clause or an Elasticsearch query, and get full records back in a stable order with a total count and a cursor. Each record carries job, employer, work history, education, skills and social profiles, with no contact data. Location filters need a contact-data product.",
        docsUrl: "https://www.datalegion.ai/docs/api-reference/person-search",
        categories: ["people-enrichment"],
        notes: [
            ...searchNotes,
            "The API key's account must hold the Person Base (No PII) product: the " +
            "response carries that account product's fields and draws " +
            "its credits.",
        ],
    },
    endpoint: "/person/search/base/no-pii",
    request: { method: "POST", path: "/person/search" },
    input: { schema: { body: zPersonSearchBody.required({ limit: true }) } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "records returned",
            consumes: { credit: "person_base", amount: 1 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.body.limit },
        }),
    },
});
