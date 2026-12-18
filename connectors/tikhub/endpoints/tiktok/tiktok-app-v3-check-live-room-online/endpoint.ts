// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok App V3: Check if live room is online",
        summary: "Check if live room is online",
        description:
            "### Purpose:\n- Check if live room is online\n- The Room ID of the live room can be obtained from the `/api/v1/tiktok/web/get_live_room_id` interface through the live room link\n### Parameters:\n- room_id: Live room id\n### Return:\n- Whether online",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/check_live_room_online_api_v1_tiktok_app_v3_check_live_room_online_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/app/v3/check_live_room_online",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
