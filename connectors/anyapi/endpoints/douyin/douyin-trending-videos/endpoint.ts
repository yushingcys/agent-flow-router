// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Douyin Trending Videos",
        summary:
            "List Douyin's trending video charts by time window and chart type, with views, likes and author reach.",
        description:
            "List Douyin's trending video charts by time window and chart type, with views, likes and author reach.",
        docsUrl: "https://getanyapi.com/api/douyin/trending-videos",
        categories: ["douyin"],
    },
    endpoint: "/douyin.trending_videos",
    request: { method: "POST", path: "/v1/run/douyin.trending_videos" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
