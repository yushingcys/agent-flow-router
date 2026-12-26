// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V2: Get user about-account info",
        summary: "Get user about-account info",
        description:
            '### Purpose:\n- Get Instagram user\'s "About this account" info, the same data shown in the in-app About this account panel\n- Support query by username or user ID; a full profile URL can also be passed in the username field\n### Parameters:\n- username: Username (either username or user_id required); a full profile URL is also accepted\n- user_id: User ID (either username or user_id required)\n### Return:\n- `data`: About-account info including user ID, country, join date and timestamp, verification status, verification date and timestamp, former username count, and accounts with shared followers\n- Note: upstream currently always returns `username` as null, `former_usernames` as 0 and `accounts_with_shared_followers` as null\n- If you only need country and join date, `/api/v1/instagram/v2/fetch_user_info` already includes about info in its response, so this endpoint is not needed',
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V2-API/fetch_user_about_info_api_v1_instagram_v2_fetch_user_about_info_get",
        categories: ["instagram"],
    },
    request: {
        method: "GET",
        path: "/api/v1/instagram/v2/fetch_user_about_info",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
