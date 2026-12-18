// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Author Base Info",
        summary: "Get Author Base Info",
        description:
            "### Purpose:\n- Get creator/author base information\n- Price: 0.002$ / time\n### Parameters:\n- o_author_id: Creator/author ID\n- platform_source: Platform source, default 1\n- platform_channel: Platform channel, default 1\n- recommend: Whether to return recommendation info, default True\n- need_sec_uid: Whether to return sec_uid, default True\n- need_linkage_info: Whether to return linkage info, default True\n### Return:\n- Creator base info data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_author_base_info_api_v1_douyin_xingtu_v2_get_author_base_info_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_author_base_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
