// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Creator: Get Creator Account Info",
        summary: "Get Creator Account Info",
        description:
            '### Purpose:\n- Retrieve basic information of a TikTok Shop creator account, including username, avatar URLs, account ID, register region, partner binding info, and permission list.\n- Useful for verifying account status, displaying user profile data, checking partner binding status, and determining access permissions for business processes.\n\n### Notes:\n- Applicable to all TikTok creator accounts.\n\n### Parameters:\n- cookie: User Cookie string for authentication\n- proxy: Optional HTTP proxy address, can be omitted if not used\n    - Example format: `http://username:password@host:port`\n\n### Return Content Description:\n- `user_id`: User ID (string)\n- `user_type`: User type (integer, indicates account type)\n- `register_region_id`: Registered region code (e.g., "us")\n- `user_name`: Username\n- `avatar`: Avatar info object\n  - `uri`: Avatar resource URI\n  - `url_list`: List of avatar image URLs\n- `permission_list`: Permission list (list of integers)\n- `partner_id`: Partner ID\n- `partner_name`: Partner name\n- `shop_account_official`: Whether it\'s an official shop account (boolean)\n- `switch_info`: Feature switch info (e.g., live event switch, string format)\n- `tt_uid`: TikTok UID (string)\n- `nick_name`: Nickname\n- `live_streamer_menu_experiment`: Live streamer menu experiment field (string, may be empty)\n- `experiment_variants`: Experiment variant configurations (object)',
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Creator-API/get_creator_account_info_api_v1_tiktok_creator_get_creator_account_info_post",
        categories: ["tiktok"],
    },
    request: {
        method: "POST",
        path: "/api/v1/tiktok/creator/get_creator_account_info",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
