// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Creator: Get creator activity detail",
        summary: "Get creator activity detail",
        description:
            "### Purpose:\n- Get Douyin creator activity detail data\n### Parameters:\n- activity_id: Activity ID (obtained from activity list interface)\n### Return:\n- Creator activity detail data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Creator-API/fetch_creator_activity_detail_api_v1_douyin_creator_fetch_creator_activity_detail_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/creator/fetch_creator_activity_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
