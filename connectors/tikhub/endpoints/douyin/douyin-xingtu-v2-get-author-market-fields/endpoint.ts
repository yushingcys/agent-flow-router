// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Author Market Fields",
        summary: "Get Author Market Fields",
        description:
            "### Purpose:\n- Get all filter field options for the creator marketplace\n- Price: 0.002$ / time\n### Parameters:\n- market_scene: Market scene, 1=default\n### Return:\n- Creator marketplace filter fields data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_author_market_fields_api_v1_douyin_xingtu_v2_get_author_market_fields_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_author_market_fields",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
