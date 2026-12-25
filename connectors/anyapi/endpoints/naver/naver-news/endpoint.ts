// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Naver News",
        summary:
            "Search Naver News, Korea's leading news search, and get the matching articles (headline, article URL, snippet, publisher, publish date, thumbnail) as clean JSON, 10 per page, by relevance or newest...",
        description:
            "Search Naver News, Korea's leading news search, and get the matching articles (headline, article URL, snippet, publisher, publish date, thumbnail) as clean JSON, 10 per page, by relevance or newest first. Page through deeper results with page.",
        docsUrl: "https://getanyapi.com/api/naver/news",
        categories: ["news-search"],
    },
    endpoint: "/naver.news",
    request: { method: "POST", path: "/v1/run/naver.news" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0008 },
            label: "request",
        },
    },
});
