// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Batch live room start status check",
        summary: "Batch live room start status check",
        description:
            "### Purpose:\n- Batch live room start status check\n- Support up to 50 live rooms query at once\n- If a live room does not exist or has ended, the corresponding position will return empty or null.\n### Parameters:\n- room_ids: Live room ID list separated by commas, e.g.: 7530611486784277278,7530633767468288782\n### Return:\n- Batch live room start status list\n### Note:\n- The same room_id will not return the start status repeatedly.",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_batch_check_live_alive_api_v1_tiktok_web_fetch_batch_check_live_alive_get",
        categories: ["tiktok"],
    },
    request: {
        method: "GET",
        path: "/api/v1/tiktok/web/fetch_batch_check_live_alive",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.05 },
        },
    },
});
