// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Video Comments",
        summary:
            "Get TikTok comments: list the comments on a TikTok video by URL, with text, author, likes, and reply count.",
        description:
            "Get TikTok comments: list the comments on a TikTok video by URL, with text, author, likes, and reply count. A page holds up to 50 comments, depending on the source.",
        docsUrl: "https://getanyapi.com/api/tiktok/video-comments",
        categories: ["tiktok"],
    },
    endpoint: "/tiktok.video_comments",
    request: { method: "POST", path: "/v1/run/tiktok.video_comments" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.PAGE,
            consumes: { credit: "default", amount: 0.00025 },
            label: "pages",
        },
        estimate: ({ data }) => ({
            counts: { PAGE: data.input.body.pages ?? 1 },
        }),
        evidence: ({ data, utils }) => ({
            counts: {
                PAGE: utils.json.optionalNum(data.output, "$.costUsd") === 0
                    ? 0
                    : (data.input.body.pages ?? 1),
            },
        }),
    },
});
