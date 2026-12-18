// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Hashtag Videos",
        summary:
            "List recent TikTok videos for a hashtag (creator, caption, views, likes, shares).",
        description:
            "List recent TikTok videos for a hashtag (creator, caption, views, likes, shares).",
        docsUrl: "https://getanyapi.com/api/tiktok/hashtag-videos",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.hashtag_videos",
    request: { method: "POST", path: "/v1/run/tiktok.hashtag_videos" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
