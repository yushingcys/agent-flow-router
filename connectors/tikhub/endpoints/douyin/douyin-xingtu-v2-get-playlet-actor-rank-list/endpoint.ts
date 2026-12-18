// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Playlet Actor Rank List",
        summary: "Get Playlet Actor Rank List",
        description:
            "### Purpose:\n- Get XingTu playlet actor ranking list data\n- Price: 0.002$ / time\n### Parameters:\n- category: Category, default `playlet_actor_list`\n- name: Ranking name, `playlet_actor_composite_list`=composite list\n- qualifier: Actor type, empty=all\n- period: 7=weekly, 30=monthly\n- date: Date, format YYYYMMDD\n### Return:\n- Playlet actor ranking data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_playlet_actor_rank_list_api_v1_douyin_xingtu_v2_get_playlet_actor_rank_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_playlet_actor_rank_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
