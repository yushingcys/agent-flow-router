// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get IP Activity Detail",
        summary: "Get IP Activity Detail",
        description:
            "### Purpose:\n- Get XingTu IP calendar activity detail\n- Price: 0.002$ / time\n### Parameters:\n- id: Activity ID, from `get_ip_activity_list`\n### Return:\n- IP activity detail data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_ip_activity_detail_api_v1_douyin_xingtu_v2_get_ip_activity_detail_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_ip_activity_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
