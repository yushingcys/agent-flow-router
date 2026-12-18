// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Get single video data",
        summary: "Get single video data",
        description:
            "### Purpose:\n- Get single video data\n### Parameters:\n- aweme_id: Video id\n### Return:\n- Video data",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_one_video_api_v1_tiktok_app_v3_fetch_one_video_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/app/v3/fetch_one_video" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
