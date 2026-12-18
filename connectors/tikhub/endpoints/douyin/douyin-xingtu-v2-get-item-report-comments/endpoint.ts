// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Item Report Comments",
        summary: "Get Item Report Comments",
        description:
            "### Purpose:\n- Get comment analysis for a video\n- Price: 0.002$ / time\n### Parameters:\n- item_id: Video (item) ID\n### Return:\n- Video comment analysis data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_item_report_comments_api_v1_douyin_xingtu_v2_get_item_report_comments_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/xingtu_v2/get_item_report_comments",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.003 },
        },
    },
});
