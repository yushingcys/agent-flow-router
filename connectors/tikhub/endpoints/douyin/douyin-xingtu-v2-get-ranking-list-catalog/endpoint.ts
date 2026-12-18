// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Ranking List Catalog",
        summary: "Get Ranking List Catalog",
        description:
            "### Purpose:\n- Get XingTu hot ranking list catalog, returns qualifier_id and other category information\n- Price: 0.002$ / time\n### Parameters:\n- codes: Classification codes, default is empty string\n- biz_scene: Business scene\n    - `douyin_flow_split_video_author_ranks`: Video creator ranking\n    - `douyin_flow_split_live_author_ranks`: Live streamer ranking\n### Return:\n- Hot ranking catalog data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_ranking_list_catalog_api_v1_douyin_xingtu_v2_get_ranking_list_catalog_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_ranking_list_catalog",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
