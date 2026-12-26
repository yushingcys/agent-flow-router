import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zSearchPeopleLookalikeBody } from "./schema/inputs.ts";

/** POST /v2/search/people/lookalike - people who resemble one seed. */
export default defineEndpoint({
    meta: {
        displayName: "Find Similar People",
        summary: "Find people who look like one seed profile.",
        description:
            "Give one LinkedIn profile URL or Reverse Contact person id " +
            "and get people with the same current function and " +
            "sub-function, seniority and location, as full profiles at " +
            "data.data. The seed itself is never among the results.",
        docsUrl:
            "https://docs.reversecontact.com/endpoints/search-people-lookalike",
        categories: ["people-enrichment"],
        notes: [
            "1 credit per profile delivered; an empty page is free.",
            "Search filters are refused here (422): the criteria come " +
            "from the seed.",
            "A seed not yet in the search index answers 404 and costs " +
            "nothing.",
        ],
    },
    request: { method: "POST", path: "/v2/search/people/lookalike" },
    input: { schema: { body: zSearchPeopleLookalikeBody } },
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
