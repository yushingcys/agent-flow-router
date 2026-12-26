// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Bilibili Huahuo: Get current advertiser account information",
        summary: "Get current advertiser account information",
        description:
            "### Purpose:\n- Retrieve the current advertiser's identity and role information to\n  identify the business account associated with the returned data.\n\n### Parameters:\n- None.\n\n### Returns:\n- Advertiser ID, user ID, username, operator type, UID name, MID, and\n  related account fields.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/account_session_info_api_v1_bilibili_huahuo_account_session_info_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/account_session_info",
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
