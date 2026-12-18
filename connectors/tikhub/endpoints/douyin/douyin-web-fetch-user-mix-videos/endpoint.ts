// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get user mix video data",
        summary: "Get user mix video data",
        description:
            "### Purpose:\n- Get user mix video data\n### Parameters:\n- mix_id: Mix id\n- max_cursor: Maximum cursor\n- count: Maximum number\n### Return:\n- User video data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_user_mix_videos_api_v1_douyin_web_fetch_user_mix_videos_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_user_mix_videos",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
