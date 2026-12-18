// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Author Convert Ability",
        summary: "Get Author Convert Ability",
        description:
            "### Purpose:\n- Get creator conversion ability data (GMV, clicks, conversion-rate ranges)\n- Price: 0.002$ / time\n### Parameters:\n- o_author_id: Creator ID\n- platform_source: Platform source, default 1\n- platform_channel: Platform channel, default 1\n- industry_id: Industry ID, 0=unlimited, default 0\n- time_range: Time range tier, default 2\n### Return:\n- Conversion ability data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_author_convert_ability_api_v1_douyin_xingtu_v2_get_author_convert_ability_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_author_convert_ability",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
