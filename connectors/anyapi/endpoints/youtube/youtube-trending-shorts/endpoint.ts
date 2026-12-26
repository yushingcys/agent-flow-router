// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Trending Shorts",
        summary:
            "List currently trending YouTube Shorts (title, channel, views, likes, duration).",
        description:
            "List currently trending YouTube Shorts (title, channel, views, likes, duration).",
        docsUrl: "https://getanyapi.com/api/youtube/trending-shorts",
        categories: ["youtube"],
    },
    endpoint: "/youtube.trending_shorts",
    request: { method: "POST", path: "/v1/run/youtube.trending_shorts" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
