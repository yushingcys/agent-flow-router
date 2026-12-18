// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok App V3: Get home feed(recommend) video data",
        summary: "Get home feed(recommend) video data",
        description:
            "### Purpose:\n- Get home feed(recommend) video data\n### Parameters:\n- cookie: User's own cookie, optional parameter, used for personalized recommendation of interface returned data.\n### Return:\n- Video recommend data",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_home_feed_api_v1_tiktok_app_v3_fetch_home_feed_post",
        categories: ["tiktok"],
    },
    request: { method: "POST", path: "/api/v1/tiktok/app/v3/fetch_home_feed" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
