import { defineEndpoint, UsageModelKind } from "@shared/core";

/** GET /v2/search/companies/available-fields - the filter reference. */
export default defineEndpoint({
    meta: {
        displayName: "List Company Search Filters",
        summary: "List every company search filter and its allowed values, " +
            "free.",
        description:
            "Metadata for every filter /v2/search/companies accepts: " +
            "name, type, description and, for closed vocabularies " +
            "(industry, area), the allowed values.",
        docsUrl:
            "https://docs.reversecontact.com/endpoints/search-companies-available-fields",
        categories: ["company-enrichment"],
    },
    request: { method: "GET", path: "/v2/search/companies/available-fields" },
    usage: { model: { kind: UsageModelKind.FREE } },
});
