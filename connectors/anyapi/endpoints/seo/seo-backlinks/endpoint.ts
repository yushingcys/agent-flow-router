// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI SEO Backlinks",
        summary:
            "Get AnyAPI SEO backlinks for a domain or URL, each with the linking page, anchor text, dofollow flag, authority rank, spam score, and first and last seen dates as normalized JSON.",
        description:
            "Get AnyAPI SEO backlinks for a domain or URL, each with the linking page, anchor text, dofollow flag, authority rank, spam score, and first and last seen dates as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/seo/backlinks",
        categories: ["seo"],
    },
    endpoint: "/seo.backlinks",
    request: { method: "POST", path: "/v1/run/seo.backlinks" },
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
                    consumes: { credit: "default", amount: 0.0288 },
                    label: "base fee",
                },
                results: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.RESULT,
                    consumes: { credit: "default", amount: 0.00005 },
                    label: "results",
                },
            },
        },
        estimate: ({ data }) => ({
            counts: { results: Math.min(data.input.body.limit, 960) },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                results: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    960,
                ),
            },
        }),
    },
});
