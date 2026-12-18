// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Media Platform V2: Get WeChat MP Account Profile",
        summary: "Get WeChat MP Account Profile",
        description:
            "### Purpose:\n- Pass an account username to get the profile: nickname / IP region / original article count / verification entity type / linked Channels account, etc.\n- NOTE: **signature and avatar are not obtainable through this path** — WeChat's profile response carries neither. They are always `null` and listed in `$.data.unavailable[]` (never faked as empty strings).\n- For the **avatar**, use `/fetch_article_detail_h5` instead (pass any article URL of that account with `raw=true`): `$.data.content.round_head_img` / `$.data.content.hd_head_img`. No endpoint currently exposes the signature.\n- Some accounts (like the example) have sparse fields; `nick_name` / `signature` / `head_url` may be `null`.\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n### Parameters:\n- username: Official account `gh_username` (`gh_…`). Sources: `content.user_name` from article detail, or `jumpInfo.userName` from WeChat Search V2 `fetch_search` (business_type=account) results. E.g. `gh_363b924965e9`\n- raw: Optional, default True. True=raw; False=simplified parsing.\n### Return:\n- Official account profile info\n\n### Response structure & JSON Path:\n#### `raw=false` (simplified, snake_case):\n- Account username (`gh_…`): `$.data.user_name`\n- Nickname (may be null): `$.data.nick_name`\n- User role: `$.data.user_role`\n- Se...",
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Media-Platform-V2-API/fetch_account_profile_api_v1_wechat_mp_v2_fetch_account_profile_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_mp/v2/fetch_account_profile",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
