// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Item Report Detail",
        summary: "Get Item Report Detail",
        description:
            "### Purpose:\n- Get a video's detail report and core performance metrics\n- Price: 0.002$ / time\n### Parameters:\n- item_id: Video (item) ID\n### Return:\n- Video information and detail-report data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_item_report_detail_api_v1_douyin_xingtu_v2_get_item_report_detail_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/xingtu_v2/get_item_report_detail",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
