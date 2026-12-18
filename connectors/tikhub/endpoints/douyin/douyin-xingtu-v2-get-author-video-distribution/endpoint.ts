// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Author Video Distribution",
        summary: "Get Author Video Distribution",
        description:
            "### Purpose:\n- Get a creator's video-content distribution\n- Price: 0.002$ / time\n### Parameters:\n- o_author_id: Creator ID\n- platform_source: Platform source, 1 for Douyin\n- platform_channel: Platform channel, 1 for short video\n### Return:\n- Creator video-content distribution data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_author_video_distribution_api_v1_douyin_xingtu_v2_get_author_video_distribution_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_author_video_distribution",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
