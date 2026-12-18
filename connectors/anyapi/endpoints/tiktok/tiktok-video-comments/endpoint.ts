// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Video Comments",
        summary:
            "List the comments on a TikTok video by URL with cursor pagination (text, author, likes, reply count).",
        description:
            "List the comments on a TikTok video by URL with cursor pagination (text, author, likes, reply count).",
        docsUrl: "https://getanyapi.com/api/tiktok/video-comments",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.video_comments",
    request: { method: "POST", path: "/v1/run/tiktok.video_comments" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0006 },
            label: "request",
        },
    },
});
