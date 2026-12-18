// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin DouPlus: Get video detail (by id or link)",
        summary: "Get video detail (by id or link)",
        description:
            "### Purpose:\n- Get a video's detail by its ID or share link/text\n### Parameters:\n- video: Video ID, or share link/text (required). e.g. `7651708301280906538`, or a share caption containing a v.douyin.com link\n### Return:\n- Matched video data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-DouPlus-API/fetch_video_detail_api_v1_douyin_douplus_fetch_video_detail_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/douplus/fetch_video_detail",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
