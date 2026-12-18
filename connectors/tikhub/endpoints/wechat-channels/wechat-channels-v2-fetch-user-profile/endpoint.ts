// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Channels V2: Get WeChat Channels User Profile & Stats",
        summary: "Get WeChat Channels User Profile & Stats",
        description:
            "### Purpose:\n- Get a creator's homepage profile and interaction stats. **Complementary** to `fetch_channel_info` (verification entity / license): this endpoint provides nickname / signature / avatar, follower / video / like / favorite / forward counts, live duration, IP region, collection count, linked official accounts, etc.\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n### Parameters:\n- username: WeChat Channels finder username (`v2_…@finder` format). Source: the `username` field of video objects in `fetch_video_detail` / `fetch_user_videos` responses; or convert a `sph…` short ID via `fetch_channel_id_to_username`. E.g. `v2_060000231003b20faec8c6e4811dc1d4c602ee30b0771bbcf220c67926bb76ab7702ac335a53@finder` (People's Daily).\n- raw: Optional, default True. True=raw response; False=simplified parsed structure.\n### Return:\n- Account homepage profile and interaction stats\n\n### Response structure & JSON Path:\n#### `raw=false` (simplified, flattened snake_case):\n- `$.data.username` — finder username\n- `$.data.nickname` / `$.data.signature` / `$.data.head_url` (avatar) / `$.data.region` (IP region, e.g. \"北京\")\n- `$.data.fans_count` — follower count. **Note: some accounts (e.g. People's Daily) return 0**\n- `$.data.feeds_count` — video count (e.g. 10555)\n- `$.data.like_count` / `$.data.fav_coun...",
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Channels-V2-API/fetch_user_profile_api_v1_wechat_channels_v2_fetch_user_profile_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_channels/v2/fetch_user_profile",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
