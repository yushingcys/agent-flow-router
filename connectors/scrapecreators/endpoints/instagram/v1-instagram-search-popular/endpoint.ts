// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Instagram: Popular Search",
        summary:
            "Use this to explore an Instagram topic and the posts Instagram curates for it.",
        description:
            "Use this to explore an Instagram topic and the posts Instagram curates for it. It scrapes the public /popular/{query} page without requiring an Instagram login. The first page returns the topic title, media count when Instagram supplies it, Instagram's generated description and sources, suggested terms, and posts. total_media_count is null when Instagram does not expose a count. When Instagram exposes pagination, the response also includes an opaque cursor; pass it with the same query to fetch more posts. Later pages return query, posts, cursor, and has_more only. For an exact hashtag through Google-indexed results, use /v1/instagram/search/hashtag. For reels only, use /v2/instagram/reels/search. Each successful request costs 1 credit.",
        docsUrl: "https://docs.scrapecreators.com/v1/instagram/search/popular",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v1/instagram/search/popular" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
