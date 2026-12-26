import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zSearchCompaniesPromptBody } from "./schema/inputs.ts";

/** POST /v2/search/companies/prompt - companies from a plain-language request. */
export default defineEndpoint({
    meta: {
        displayName: "Find Companies by Prompt",
        summary: "Describe the companies you want in plain language and get " +
            "matching profiles.",
        description:
            "Agentic company search: a plain-language request, in any " +
            "language, is read into Company Search filters and the " +
            "matching full company profiles are returned at data.data. " +
            "data.interpretation shows the filters that were applied and " +
            "anything in the prompt no filter covers. For explicit " +
            "filters use /v2/search/companies, which does not charge for " +
            "reading the prompt.",
        docsUrl:
            "https://docs.reversecontact.com/endpoints/search-companies-prompt",
        categories: ["company-enrichment"],
        notes: [
            "1 credit per request, even when nothing matches, plus 1 " +
            "credit per company delivered.",
            "A prompt no filter can be read from answers 422 " +
            "NO_FILTERS_INTERPRETED and costs nothing.",
            "To page, send the same prompt with the cursor: a prompt " +
            "keeps its filters for 24 hours.",
        ],
    },
    request: { method: "POST", path: "/v2/search/companies/prompt" },
    input: {
        schema: {
            body: zSearchCompaniesPromptBody.required({ perPage: true }),
        },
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
                    label: "companies",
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
