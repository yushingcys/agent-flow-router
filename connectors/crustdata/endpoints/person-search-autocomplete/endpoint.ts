import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zAutocompleteBody } from "../../schema/autocomplete.ts";

const shape = zAutocompleteBody.shape;

/** POST /person/search/autocomplete — suggest valid filter values for person search (FREE). */
export default defineEndpoint({
    meta: {
        displayName: "Suggest Person Filters",
        summary:
            "List the valid values of a person search filter field (free).",
        description:
            "Autocomplete valid indexed filter values for Crustdata's " +
            "`/person/search` fields (e.g. `current_employers.title`, " +
            "`current_employers.seniority_level`, `skills`, `region`) " +
            'before running a paid people search. Pass `query: ""` to list ' +
            "the top values sorted by frequency. Free of charge.",
        docsUrl:
            "https://docs.crustdata.com/docs/api/person-search-autocomplete",
        categories: ["people-enrichment"],
        notes: [
            "Free endpoint — consumes 0 Crustdata credits.",
        ],
    },
    endpoint: "/person/search/autocomplete",
    request: { method: "POST", path: "/person/search/autocomplete" },
    input: {
        schema: {
            body: zAutocompleteBody.extend({
                limit: shape.limit.unwrap().default(20),
            }),
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
