// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI YouTube Hashtag Search",
        summary:
            "Search YouTube videos by hashtag with cursor pagination (title, channel, views, length, publish time).",
        description:
            "Search YouTube videos by hashtag with cursor pagination (title, channel, views, length, publish time).",
        docsUrl: "https://getanyapi.com/api/youtube/search-hashtag",
        categories: ["youtube"],
    },
    endpoint: "/youtube.search_hashtag",
    request: { method: "POST", path: "/v1/run/youtube.search_hashtag" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
