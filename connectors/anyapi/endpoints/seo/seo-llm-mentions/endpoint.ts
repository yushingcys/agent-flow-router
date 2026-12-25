// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI SEO LLM Mentions",
        summary:
            "Find AI answers that mention a domain or keyword, or cite a page or a whole site section, from Google AI Overviews or ChatGPT, each with the question asked, the answer, its cited sources, and AI se...",
        description:
            "Find AI answers that mention a domain or keyword, or cite a page or a whole site section, from Google AI Overviews or ChatGPT, each with the question asked, the answer, its cited sources, and AI search volume as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/seo/llm-mentions",
        categories: ["geo"],
        notes: [
            "Send exactly one of: domain, keyword, url.",
            "With `includeSubpaths: true`, `url` must not carry a query string.",
        ],
    },
    endpoint: "/seo.llm_mentions",
    request: { method: "POST", path: "/v1/run/seo.llm_mentions" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(10),
            }),
            queryParams: zQuery,
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.12 },
                    label: "base fee",
                },
                results: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.0012 },
                    label: "results",
                },
            },
        },
        estimate: ({ data }) => ({
            counts: { results: Math.min(data.input.body.limit, 1000) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                results: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    1000,
                ),
            },
        }),
    },
});
