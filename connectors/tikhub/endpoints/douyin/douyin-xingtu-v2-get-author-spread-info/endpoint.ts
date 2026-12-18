// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Author Spread Info",
        summary: "Get Author Spread Info",
        description:
            "### Purpose:\n- Get creator/author spread value information (commercial capability)\n- Price: 0.002$ / time\n### Parameters:\n- o_author_id: Creator/author ID\n- platform_source: Platform source, default 1\n- platform_channel: Platform channel, default 1\n- type: Video type, 1=personal video\n- flow_type: Flow type, default 0\n- only_assign: Only assigned videos, default False\n- range: Time range, 2=last 30 days, 3=last 90 days\n### Return:\n- Creator spread value data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_author_spread_info_api_v1_douyin_xingtu_v2_get_author_spread_info_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_author_spread_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
