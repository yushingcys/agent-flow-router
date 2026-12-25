// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI People Search - FullEnrich",
        summary:
            "Prospect FullEnrich's person database by title, seniority, function, skill, language and location, plus any current or past employer firmographic.",
        description:
            "Prospect FullEnrich's person database by title, seniority, function, skill, language and location, plus any current or past employer firmographic. Every row carries the person's employer record. Billed per person returned.",
        docsUrl: "https://getanyapi.com/api/people-search/fullenrich",
        categories: ["people-enrichment"],
        notes: ["Send at least one filter."],
    },
    endpoint: "/people_search.fullenrich",
    request: { method: "POST", path: "/v1/run/people_search.fullenrich" },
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
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            consumes: { credit: "default", amount: 0.0252 },
            label: "results",
        },
        estimate: ({ data }) => ({
            counts: {
                RESULT: Math.min(data.input.body.limit, 100) *
                    (data.input.body.pages ?? 1),
            },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                RESULT: Math.min(
                    utils.json.optionalNum(data.output, "$.items") ?? 0,
                    100 * (data.input.body.pages ?? 1),
                ),
            },
        }),
    },
});
