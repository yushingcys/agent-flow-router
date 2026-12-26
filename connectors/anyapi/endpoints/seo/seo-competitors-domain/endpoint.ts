// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI SEO Competitor Domains",
        summary:
            "Get AnyAPI SEO competitor domains for a target domain with shared keyword counts and organic metrics as normalized JSON.",
        description:
            "Get AnyAPI SEO competitor domains for a target domain with shared keyword counts and organic metrics as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/seo/competitors-domain",
        categories: ["seo"],
    },
    endpoint: "/seo.competitors_domain",
    request: { method: "POST", path: "/v1/run/seo.competitors_domain" },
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
                    consumes: { credit: "default", amount: 0.02864 },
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
