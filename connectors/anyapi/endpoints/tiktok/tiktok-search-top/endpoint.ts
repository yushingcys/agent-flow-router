// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Top Search",
        summary:
            "Search TikTok's top results for a keyword (caption, views, likes, comments, shares) with cursor pagination.",
        description:
            "Search TikTok's top results for a keyword (caption, views, likes, comments, shares) with cursor pagination.",
        docsUrl: "https://getanyapi.com/api/tiktok/search-top",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.search_top",
    request: { method: "POST", path: "/v1/run/tiktok.search_top" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00046 },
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
