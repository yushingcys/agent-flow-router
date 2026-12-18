// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get IP Activity Industry List",
        summary: "Get IP Activity Industry List",
        description:
            "### Purpose:\n- Get the industry list for XingTu IP calendar\n- Price: 0.002$ / time\n### Return:\n- Industry list data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_ip_activity_industry_list_api_v1_douyin_xingtu_v2_get_ip_activity_industry_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_ip_activity_industry_list",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
