// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Get data of specified live room",
        summary: "Get data of specified live room",
        description:
            "### Purpose:\n- Get data of specified live room\n### Parameters:\n- room_id: Live room id\n### Return:\n- Live room data",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/fetch_live_room_info_api_v1_tiktok_app_v3_fetch_live_room_info_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/fetch_live_room_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
