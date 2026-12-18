// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Author Link Info",
        summary: "Get Author Link Info",
        description:
            "### Purpose:\n- Get creator Xingtu link indices (cooperation / CP / conversion / shopping index)\n- Price: 0.002$ / time\n### Parameters:\n- o_author_id: Creator ID\n- platform_source: Platform source, default 1\n- platform_channel: Platform channel, default 1\n- industy_tag: Industry tag, 0=unlimited, default 0\n### Return:\n- Link index data (cooperate_index / cp_index / link_convert_index / link_shopping_index)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_author_link_info_api_v1_douyin_xingtu_v2_get_author_link_info_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_author_link_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.004 },
        },
    },
});
