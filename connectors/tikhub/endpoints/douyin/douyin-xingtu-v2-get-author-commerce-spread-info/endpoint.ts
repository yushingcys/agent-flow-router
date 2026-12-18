// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Author Commerce Spread Info",
        summary: "Get Author Commerce Spread Info",
        description:
            "### Purpose:\n- Get cost-effectiveness and performance estimates for a creator's short-video collaborations, including CPM and CPE\n- Supports evaluation of content performance with marketing traffic excluded\n- Price: 0.002$ / time\n### Parameters:\n- o_author_id: Creator ID\n### Return:\n- Product-placement video: `cpm_20_60`, `cpe_20_60`\n- Custom video: `cpm_60`, `cpe_60`\n- Other estimated commerce-spread performance data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_author_commerce_spread_info_api_v1_douyin_xingtu_v2_get_author_commerce_spread_info_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_author_commerce_spread_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.003 },
        },
    },
});
