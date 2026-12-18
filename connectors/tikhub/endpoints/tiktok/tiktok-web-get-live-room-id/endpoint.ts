// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok Web: Extract live room ID from live room link",
        summary: "Extract live room ID from live room link",
        description:
            "### Purpose:\n- Extract live room Room ID from live room link\n- Support short links, such as: https://vt.tiktok.com/ZSjuyJnWQ/\n- Support long links, such as: https://www.tiktok.com/@maksukaracun/live\n### Parameters:\n- live_room_url: Live room link\n### Return:\n- Live room Room ID",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/get_live_room_id_api_v1_tiktok_web_get_live_room_id_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/get_live_room_id" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
