import { defineEndpoint, UsageModelKind } from "@shared/core";

/** GET /v2/search/people/available-fields - the filter reference. */
export default defineEndpoint({
    meta: {
        displayName: "List People Search Filters",
        summary: "List every people search filter and its allowed values, " +
            "free.",
        description:
            "Metadata for every filter /v2/search/people accepts: name, " +
            "type, description and, for closed vocabularies (industry, " +
            "function, sub-function, seniority, area), the allowed " +
            "values.",
        docsUrl:
            "https://docs.reversecontact.com/endpoints/search-people-available-fields",
        categories: ["people-enrichment"],
    },
    request: { method: "GET", path: "/v2/search/people/available-fields" },
    usage: { model: { kind: UsageModelKind.FREE } },
});
