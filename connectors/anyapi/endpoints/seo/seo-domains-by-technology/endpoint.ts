// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI SEO Domains By Technology",
        summary:
            "Find websites running a given technology, category, or on-page term: domain, rank, detected stack, contacts, and social profiles as normalized JSON.",
        description:
            "Find websites running a given technology, category, or on-page term: domain, rank, detected stack, contacts, and social profiles as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/seo/domains-by-technology",
        categories: ["domain-intelligence"],
        notes: ["Send exactly one of: technology, category, group, keyword."],
    },
    endpoint: "/seo.domains_by_technology",
    request: { method: "POST", path: "/v1/run/seo.domains_by_technology" },
    input: {
        schema: {
            body: zBody.extend({
                limit: zBody.shape.limit.unwrap().default(20),
            }),
            queryParams: zQuery,
        },
    },
    usage: {
        model: {
            kind: UsageModelKind.COMPOSITE,
            components: {
                pages: {
                    kind: UsageModelKind.PER_UNIT,
                    unit: Unit.PAGE,
                    consumes: { credit: "default", amount: 0.01464 },
                    label: "pages",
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
            counts: {
                pages: data.input.body.pages ?? 1,
                results: Math.min(data.input.body.limit, 100) *
                    (data.input.body.pages ?? 1),
            },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                pages: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
                results: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    100 * (data.input.body.pages ?? 1),
                ),
            },
        }),
    },
});
