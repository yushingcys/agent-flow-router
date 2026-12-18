// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web: Get related videos",
        summary: "Get related videos",
        description:
            "### Purpose:\n- Get related videos by video ID.\n### Parameters:\n- video_id: Video ID, get it from the URL, for example: https://www.youtube.com/watch?v=LuIL5JATZsc, the id is LuIL5JATZsc.\n- continuation_token: Token to continue fetching related videos. Default is None.\n### Returns:\n- Related videos.",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-API/get_relate_video_api_v1_youtube_web_get_relate_video_get",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/api/v1/youtube/web/get_relate_video" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
