// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Batch Get Video Information",
        summary: "Batch Get Video Information",
        description:
            "### Purpose:\n- Batch Get Video Information, support photo, video, etc., up to 50 videos at a time, this interface charges a fixed price of 0.001$ * 50 = 0.05$ each time.\n- If this interface fails, please use the APP interface instead.\n### Parameters:\n- aweme_ids: List of video ids, up to 50 video ids are supported.\n### Return:\n- Video data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_multi_video_api_v1_douyin_web_fetch_multi_video_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/web/fetch_multi_video" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.05 },
        },
    },
});
