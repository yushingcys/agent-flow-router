import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zSearchPeoplePromptBody } from "./schema/inputs.ts";

/** POST /v2/search/people/prompt - people from a plain-language request. */
export default defineEndpoint({
    meta: {
        displayName: "Find People by Prompt",
        summary: "Describe the people you want in plain language and get " +
            "matching profiles.",
        description:
            "Agentic people search: a plain-language request, in any " +
            "language, is read into People Search filters and the " +
            "matching full profiles are returned at data.data. " +
            "data.interpretation shows the filters that were applied and " +
            "anything in the prompt no filter covers. For explicit " +
            "filters use /v2/search/people, which does not charge for " +
            "reading the prompt.",
        docsUrl:
            "https://docs.reversecontact.com/endpoints/search-people-prompt",
        categories: ["people-enrichment"],
        notes: [
            "1 credit per request, even when nothing matches, plus 1 " +
            "credit per profile delivered.",
            "A prompt no filter can be read from answers 422 " +
            "NO_FILTERS_INTERPRETED and costs nothing.",
            "To page, send the same prompt with the cursor: a prompt " +
            "keeps its filters for 24 hours.",
        ],
    },
    request: { method: "POST", path: "/v2/search/people/prompt" },
    input: {
        schema: { body: zSearchPeoplePromptBody.required({ perPage: true }) },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                search: {
                    kind: UsageModelKind.PER_CALL,
                    label: "search",
                    consumes: { credit: "default", amount: 1 },
                },
                result: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    label: "profiles",
                    consumes: { credit: "default", amount: 1 },
                },
            },
        },
        estimate: ({ data }) => ({
            counts: { result: data.input.body.perPage },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                result: utils.json.optionalLen(data.output, "$.data.data") ?? 0,
            },
        }),
    },
});
