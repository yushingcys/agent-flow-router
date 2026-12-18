// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub TikTok Web: Get live room information via live link",
        summary: "Get live room information via live link",
        description:
            "### Purpose:\n- Get live room information via live link\n- This interface can get offline live room information\n### Parameters:\n- live_room_url: Live room link\n### Return:\n- Live room information",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_tiktok_live_data_api_v1_tiktok_web_fetch_tiktok_live_data_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/web/fetch_tiktok_live_data",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
