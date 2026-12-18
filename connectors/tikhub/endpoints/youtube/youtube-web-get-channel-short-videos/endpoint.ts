// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web: Get channel short videos",
        summary: "Get channel short videos",
        description:
            "### Purpose:\n- Get channel short videos.\n### Parameters:\n- channel_id: Channel ID.\n- continuation_token: Token to continue fetching channel short videos. Default is None.\n### Returns:\n- Channel short videos.",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-API/get_channel_short_videos_api_v1_youtube_web_get_channel_short_videos_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web/get_channel_short_videos",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
