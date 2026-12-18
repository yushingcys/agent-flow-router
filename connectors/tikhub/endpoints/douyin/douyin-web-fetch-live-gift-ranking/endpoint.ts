// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Web: Get live room gift user ranking",
        summary: "Get live room gift user ranking",
        description:
            "### Purpose:\n- Get live room gift user ranking\n### Parameters:\n- room_id: Room room_id\n- rank_type: Leaderboard type, default is 30, no need to modify.\n### Return:\n- Leaderboard data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Web-API/fetch_live_gift_ranking_api_v1_douyin_web_fetch_live_gift_ranking_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/web/fetch_live_gift_ranking",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
