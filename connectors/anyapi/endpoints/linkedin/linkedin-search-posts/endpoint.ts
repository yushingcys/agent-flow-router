// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI LinkedIn Post Search",
        summary:
            "Search public LinkedIn posts by keyword with LinkedIn's own post search, one page per call: text, link, author, engagement, images, video link, poll and publish date.",
        description:
            "Search public LinkedIn posts by keyword with LinkedIn's own post search, one page per call: text, link, author, engagement, images, video link, poll and publish date. Use this when you want LinkedIn's own keyword results at a flat price per page. For filters by author, company, industry or content type, sorting, and full author and attachment details, priced per post, use linkedin.search_posts_full. For top comments and video transcripts, use linkedin.web_search_posts.",
        docsUrl: "https://getanyapi.com/api/linkedin/search-posts",
        categories: ["linkedin"],
    },
    endpoint: "/linkedin.search_posts",
    request: { method: "POST", path: "/v1/run/linkedin.search_posts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00175 },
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
