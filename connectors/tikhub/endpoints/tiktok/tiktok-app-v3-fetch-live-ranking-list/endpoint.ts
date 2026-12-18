// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Get live room ranking list",
        summary: "Get live room ranking list",
        description:
            "### Purpose:\n- Get ranking list of audience in live room\n### Parameters:\n- room_id: Live room id\n- anchor_id: Anchor id\n### Return:\n- Ranking list data",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_live_ranking_list_api_v1_tiktok_app_v3_fetch_live_ranking_list_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_live_ranking_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
