// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Creator: Get creator hot challenge billboard",
        summary: "Get creator hot challenge billboard",
        description:
            "### Purpose:\n- Get Douyin creator platform hot challenge billboard data\n### Return:\n- Hot challenge billboard data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_creator_hot_challenge_billboard_api_v1_douyin_creator_fetch_creator_hot_challenge_billboard_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_creator_hot_challenge_billboard",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
