// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Reels Search",
        summary:
            "Search Instagram Reels by keyword: matching reels with view, like, and comment counts, caption, creator, and duration, ranked by relevance.",
        description:
            "Search Instagram Reels by keyword: matching reels with view, like, and comment counts, caption, creator, and duration, ranked by relevance. To narrow by recency, use instagram.web_reels_search.",
        docsUrl: "https://getanyapi.com/api/instagram/reels-search",
        categories: ["instagram"],
    },
    endpoint: "/instagram.reels_search",
    request: { method: "POST", path: "/v1/run/instagram.reels_search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00188 },
            label: "pages",
        },
        estimate: ({ data }) => ({
            counts: { PAGE: data.input.body.pages ?? 1 },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                PAGE: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
            },
        }),
    },
});
