// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Video Analytics",
        summary:
            "TikTok video analytics by URL: how one post performed over time.",
        description:
            "TikTok video analytics by URL: how one post performed over time. Returns views, likes, comments and saves per hour while the post is young and per day after that, covering its first 14 days from posting, plus the lifetime totals and TikTok's one-line overview of the post's performance. Posts older than 14 days return the totals with empty timelines. For the totals alone, tiktok.video is the cheaper lookup.",
        docsUrl: "https://getanyapi.com/api/tiktok/video-analytics",
        categories: ["tiktok"],
        notes: ["Send at least one of: url, id."],
    },
    endpoint: "/tiktok.video_analytics",
    request: { method: "POST", path: "/v1/run/tiktok.video_analytics" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0012 },
            label: "request",
        },
    },
});
