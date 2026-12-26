// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Post Web Search",
        summary:
            "Search public LinkedIn posts by keyword through web search results: text, link, author, engagement, publish date, top comments, video and transcript.",
        description:
            "Search public LinkedIn posts by keyword through web search results: text, link, author, engagement, publish date, top comments, video and transcript. Results are the posts a search engine has indexed, not LinkedIn's own post search, and work best with English keywords. Use this when you need top comments or a video transcript with each post, when available. For LinkedIn's own post search, use linkedin.search_posts.",
        docsUrl: "https://getanyapi.com/api/linkedin/web-search-posts",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.web_search_posts",
    request: { method: "POST", path: "/v1/run/linkedin.web_search_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.0012 },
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
