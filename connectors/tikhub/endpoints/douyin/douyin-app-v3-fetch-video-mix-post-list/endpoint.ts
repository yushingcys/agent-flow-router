// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin App V3: Get Douyin video mix post list data",
        summary: "Get Douyin video mix post list data",
        description:
            "### Purpose:\n- Get Douyin video mix post list data\n### Parameters:\n- mix_id: Mix id\n- cursor: Cursor, used for paging, the first page is 0, the second page is the cursor value in the first response.\n- count: Number Please keep the default, otherwise there will be BUG.\n### Return:\n- Video mix post list data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-App-V3-API/fetch_video_mix_post_list_api_v1_douyin_app_v3_fetch_video_mix_post_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/app/v3/fetch_video_mix_post_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
