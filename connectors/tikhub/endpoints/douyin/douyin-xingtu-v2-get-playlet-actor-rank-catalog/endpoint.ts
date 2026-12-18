// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Playlet Actor Rank Catalog",
        summary: "Get Playlet Actor Rank Catalog",
        description:
            "### Purpose:\n- Get XingTu playlet actor ranking catalog\n- Price: 0.002$ / time\n### Return:\n- Playlet actor ranking catalog data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_playlet_actor_rank_catalog_api_v1_douyin_xingtu_v2_get_playlet_actor_rank_catalog_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/xingtu_v2/get_playlet_actor_rank_catalog",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
