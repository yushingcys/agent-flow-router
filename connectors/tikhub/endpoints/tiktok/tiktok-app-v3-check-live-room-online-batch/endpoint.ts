// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok App V3: Batch check if live rooms are online",
        summary: "Batch check if live rooms are online",
        description:
            "### Purpose:\n- Batch check TikTok live rooms' online status, supports up to 50 room IDs\n- Room IDs can be retrieved from `/api/v1/tiktok/web/get_live_room_id`\n### Parameters:\n- room_ids: List of TikTok live room IDs\n### Return:\n- Online status per room",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-App-V3-API/check_live_room_online_batch_api_v1_tiktok_app_v3_check_live_room_online_batch_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/app/v3/check_live_room_online_batch",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
