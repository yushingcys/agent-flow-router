// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Multi Get Author Info",
        summary: "Multi Get Author Info",
        description:
            "### Purpose:\n- Get info for multiple creators in one call, saving request quota\n- Price: 0.002$ / time\n### Parameters:\n- author_ids: Creator ID list, up to 50 per call (exceeding returns an error)\n- platform_source: Platform source, default 1\n- platform_channel: Platform channel, default 1\n### Return:\n- Creator info data (authors: matched creators, not_exist_author_ids: unknown IDs)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/multi_get_author_info_api_v1_douyin_xingtu_v2_multi_get_author_info_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/xingtu_v2/multi_get_author_info",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
