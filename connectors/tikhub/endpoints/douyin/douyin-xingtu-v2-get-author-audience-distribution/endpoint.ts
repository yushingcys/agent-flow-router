// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Douyin Xingtu V2: Get Author Audience Distribution",
        summary: "Get Author Audience Distribution",
        description:
            "### Purpose:\n- Get creator audience profile distribution\n- Price: 0.002$ / time\n### Parameters:\n- o_author_id: Creator ID\n- platform_source: Platform source, default 1\n- platform_channel: Platform channel, default 1\n- link_type: Audience profile link type, required; example: `5`. Omitting it prevents valid profile data from being returned\n### Return:\n- Audience distribution data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_author_audience_distribution_api_v1_douyin_xingtu_v2_get_author_audience_distribution_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_author_audience_distribution",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
