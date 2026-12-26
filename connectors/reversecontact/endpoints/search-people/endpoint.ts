import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zSearchPeopleBody } from "./schema/inputs.ts";

/** POST /v2/search/people - people matching structured filters. */
export default defineEndpoint({
    meta: {
        displayName: "Search People",
        summary: "Search professional profiles by title, company, seniority, " +
            "skills, location and more.",
        description:
            "Find people with structured filters: name, headline, current " +
            "or past title, company, industry, employer size, function, " +
            "seniority, contract type, school, career length, skills, " +
            "languages, recent job changes and location, most with an " +
            "exclude twin. All filters are AND-combined and a list inside " +
            "one filter is OR. Returns full profiles at data.data. Size " +
            "the audience first with the free /v2/search/people/count.",
        docsUrl: "https://docs.reversecontact.com/endpoints/search-people",
        categories: ["people-enrichment"],
        notes: [
            "1 credit per profile delivered; an empty page is free.",
            "Unknown values in a closed-vocabulary filter answer 422 with " +
            "suggestions and cost nothing.",
        ],
    },
    request: { method: "POST", path: "/v2/search/people" },
    input: { schema: { body: zSearchPeopleBody.required({ perPage: true }) } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "profiles",
            consumes: { credit: "default", amount: 1 },
        },
        estimate: ({ data }) => ({
            counts: { RESULT: data.input.body.perPage },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: utils.json.optionalLen(data.output, "$.data.data") ?? 0,
            },
        }),
    },
});
