// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Live room start status check",
        summary: "Live room start status check",
        description:
            "### Purpose:\n- Live room start status check\n- If the current live room does not exist or has ended, it will return empty.\n### Parameters:\n- room_id: Live room ID\n### Return:\n- Live room start status",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_check_live_alive_api_v1_tiktok_web_fetch_check_live_alive_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/web/fetch_check_live_alive",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
