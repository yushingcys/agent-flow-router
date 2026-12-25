// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Keyword Search",
        summary:
            "Search TikTok by keyword and get matching videos (caption, views, likes, comments, shares) as normalized JSON.",
        description:
            "Search TikTok by keyword and get matching videos (caption, views, likes, comments, shares) as normalized JSON.",
        docsUrl: "https://getanyapi.com/api/tiktok/search-keyword",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.search_keyword",
    request: { method: "POST", path: "/v1/run/tiktok.search_keyword" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00029 },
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
