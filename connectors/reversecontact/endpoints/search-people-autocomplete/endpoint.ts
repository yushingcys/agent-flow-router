import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zAutocompleteBody } from "./schema/inputs.ts";

/** POST /v2/search/people/auto-completion-fields - filter values by prefix. */
export default defineEndpoint({
    meta: {
        displayName: "Autocomplete People Search Value",
        summary: "Complete a partial people search filter value, free.",
        description:
            "Turn a few typed characters into the exact values a People " +
            "Search filter holds, best first: skills, languages, job " +
            "titles, companies, schools, cities, regions, industries, " +
            "countries and areas. Send value in the filter and show " +
            "label.",
        docsUrl:
            "https://docs.reversecontact.com/endpoints/search-people-auto-completion-fields",
        categories: ["people-enrichment"],
        notes: [
            "query needs at least 3 characters for positionTitle, " +
            "currentPositionTitle, companyName and currentCompanyName, 2 " +
            "for skills, languages, schoolName, city and region, 1 for " +
            "industry, countryCode and area; a shorter one answers 422.",
        ],
    },
    request: {
        method: "POST",
        path: "/v2/search/people/auto-completion-fields",
    },
    input: { schema: { body: zAutocompleteBody } },
    usage: { model: { kind: UsageModelKind.FREE } },
});
