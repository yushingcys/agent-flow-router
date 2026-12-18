// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin App V3: Get Douyin video mix detail data",
        summary: "Get Douyin video mix detail data",
        description:
            "### Purpose:\n- Get Douyin video mix detail data\n### Parameters:\n- mix_id: Mix id\n### Return:\n- Video mix detail data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_video_mix_detail_api_v1_douyin_app_v3_fetch_video_mix_detail_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_video_mix_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
