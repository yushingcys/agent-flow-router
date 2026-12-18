// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Batch Get Video Information",
        summary: "Batch Get Video Information",
        description:
            "### Purpose:\n- Batch Get Video Information, support photo, video, etc., up to 10 videos at a time, this interface charges a fixed price of 0.001$ * 10 = 0.01$ each time.\n- If this interface reports an error, please use the fetch_multi_video_v3 interface.\n### Parameters:\n- aweme_ids: List of video ids, up to 10 video ids are supported.\n### Return:\n- Video data",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_multi_video_api_v1_tiktok_app_v3_fetch_multi_video_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/app/v3/fetch_multi_video",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
