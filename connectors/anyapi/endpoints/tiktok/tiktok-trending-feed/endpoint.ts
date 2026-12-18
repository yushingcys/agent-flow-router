// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Trending Feed",
        summary:
            "Sample TikTok's For You feed as served to a viewer in one country (caption, views, likes, comments, author).",
        description:
            "Sample TikTok's For You feed as served to a viewer in one country (caption, views, likes, comments, author). Returns a rotating sample, not a ranked chart.",
        docsUrl: "https://getanyapi.com/api/tiktok/trending-feed",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.trending_feed",
    request: { method: "POST", path: "/v1/run/tiktok.trending_feed" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0008 },
            label: "request",
        },
    },
});
