import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zAutocompleteBody } from "../../schema/autocomplete.ts";

const shape = zAutocompleteBody.shape;

/** POST /company/search/autocomplete — suggest valid filter values for company search (FREE). */
export default defineEndpoint({
    meta: {
        displayName: "Suggest Company Filters",
        summary:
            "List the valid values of a company search filter field (free).",
        description:
            "Autocomplete valid indexed filter values for Crustdata's " +
            "`/company/search` fields (e.g. `basic_info.industries`, " +
            "`headquarters.country`, `funding.last_round_type`, " +
            "`technographics.*`) before running a paid company search. " +
            'Pass `query: ""` to list the top values sorted by frequency. ' +
            "Free of charge.",
        docsUrl:
            "https://docs.crustdata.com/docs/api/company-search-autocomplete",
        categories: ["company-enrichment"],
        notes: [
            "Free endpoint — consumes 0 Crustdata credits.",
        ],
    },
    endpoint: "/company/search/autocomplete",
    request: { method: "POST", path: "/company/search/autocomplete" },
    input: {
        schema: {
            body: zAutocompleteBody.extend({
                limit: shape.limit.unwrap().default(20),
            }),
        },
    },
    usage: { model: { kind: UsageModelKind.FREE } },
});
