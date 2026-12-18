// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Instagram Reels Web Search",
        summary:
            "Search Instagram Reels through a web search index rather than Instagram's own search, and get matching reels (caption, likes, comments, creator, and duration).",
        description:
            "Search Instagram Reels through a web search index rather than Instagram's own search, and get matching reels (caption, likes, comments, creator, and duration). That is what lets it filter by a recency window and page by number, and it is also why the results are whatever the index has crawled rather than what Instagram ranks right now, and why paging tops out around 110 reels per query (11 pages of 10). Instagram does not return view or play counts here. For Instagram's own live reels search, with view counts, use instagram.reels_search.",
        docsUrl: "https://getanyapi.com/api/instagram/web-reels-search",
        categories: ["instagram"],
    },
    endpoint: "/instagram.web_reels_search",
    request: { method: "POST", path: "/v1/run/instagram.web_reels_search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
