// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI SEO Ranked Keywords",
        summary:
            "Get AnyAPI SEO ranked keywords for a domain with rankings, traffic estimates, volume, CPC, difficulty, and intent as normalized JSON.",
        description:
            "Get AnyAPI SEO ranked keywords for a domain with rankings, traffic estimates, volume, CPC, difficulty, and intent as normalized JSON. One call returns up to 1,000 keywords; use offset to page further.",
        docsUrl: "https://getanyapi.com/api/seo/ranked-keywords",
        categories: ["seo"],
    },
    endpoint: "/seo.ranked_keywords",
    request: { method: "POST", path: "/v1/run/seo.ranked_keywords" },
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
                    consumes: { credit: "default", amount: 0.01496 },
                    label: "base fee",
                },
                results: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.00016 },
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
