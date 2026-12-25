// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI SEO Keyword Overview",
        summary:
            "Get AnyAPI SEO keyword metrics including search volume, CPC, competition, difficulty, and search intent as normalized JSON.",
        description:
            "Get AnyAPI SEO keyword metrics including search volume, CPC, competition, difficulty, and search intent as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/seo/keyword-overview",
        categories: ["seo"],
    },
    endpoint: "/seo.keyword_overview",
    request: { method: "POST", path: "/v1/run/seo.keyword_overview" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                call: {
                    kind: UsageModelKind.PER_CALL,
                    consumes: { credit: "default", amount: 0.01438 },
                    label: "base fee",
                },
                keywords: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.00016 },
                    label: "keywords",
                },
            },
        },
        estimate: ({ data }) => ({
            counts: {
                keywords: Math.min(data.input.body.keywords.length, 700),
            },
        }),
        evidence: ({ data }) => ({
            counts: {
                keywords: Math.min(data.input.body.keywords.length, 700),
            },
        }),
    },
});
