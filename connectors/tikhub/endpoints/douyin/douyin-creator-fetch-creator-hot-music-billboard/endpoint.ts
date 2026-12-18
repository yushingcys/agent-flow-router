// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Creator: Get creator hot music billboard",
        summary: "Get creator hot music billboard",
        description:
            "### Purpose:\n- Get Douyin creator platform hot music billboard data\n### Parameters:\n- billboard_tag: Billboard tag, 0=all, other values can be obtained through config interface\n- order_key: Order key (1=highest views, 2=most likes, 4=highest popularity, 5=most submissions)\n- time_filter: Time filter (1=24 hours, 2=7 days, 3=30 days)\n### Return:\n- Hot music billboard data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_creator_hot_music_billboard_api_v1_douyin_creator_fetch_creator_hot_music_billboard_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_creator_hot_music_billboard",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
