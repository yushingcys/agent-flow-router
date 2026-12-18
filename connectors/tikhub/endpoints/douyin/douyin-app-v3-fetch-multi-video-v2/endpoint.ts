// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin App V3: Batch Get Video Information V2",
        summary: "Batch Get Video Information V2",
        description:
            "### Purpose:\n- Batch Get Video Information, support photo, video, etc., up to 50 videos at a time, this interface charges a fixed price of 0.001$ * 50 = 0.05$ each time.\n### Parameters:\n- aweme_ids: List of video ids, up to 50 video ids are supported.\n### Return:\n- Video data\n### Note:\n- If the interface returns empty, please use the same parameters to request the Web version interface. The specific response status code refers to:\n    - JSON PATH: $.data.filter_list[0].reason\n    - 8: This content is temporarily unavailable for viewing due to overseas copyright restrictions (short dramas, movie clips, etc.)\n    - 8: The video does not exist or has been deleted\n    - 5: This content is marked as private content and does not have public display permissions\n    - 10: This content is marked as partially visible, only visible to some users chosen by the author\n    - For more status codes, please submit them to our customer support for supplementation.",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_multi_video_v2_api_v1_douyin_app_v3_fetch_multi_video_v2_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/app/v3/fetch_multi_video_v2",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.05 },
        },
    },
});
