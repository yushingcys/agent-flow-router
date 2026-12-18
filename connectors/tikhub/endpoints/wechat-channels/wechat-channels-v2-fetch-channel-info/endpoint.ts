// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Channels V2: Get WeChat Channels Account Info",
        summary: "Get WeChat Channels Account Info",
        description:
            '### Purpose:\n- Get the "More Info" of a WeChat Channels account: basic info section (IP location / profile location / **Channel ID** = public sph ID) + verification section (service unit / entity type / internet news service license number / service category / verification time).\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n### Parameters:\n- username: WeChat Channels finder username (`v2_…@finder` format), e.g. `v2_060000231003b20faec8c6e4811dc1d4c602ee30b0771bbcf220c67926bb76ab7702ac335a53@finder` (People\'s Daily).\n    - How to get it:\n        - The `username` field of each video object in `fetch_video_detail` / `fetch_user_videos` responses (most common)\n        - `fetch_channel_id_to_username`: convert a Channel ID (`sph…` short ID, e.g. `sphi9BjV8GK0Zsl`) into a finder username\n- raw: Optional, default True. True=raw response; False=simplified parsed structure.\n### Return:\n- Basic info and verification info of the WeChat Channels account\n\n### Response structure & JSON Path:\n#### `raw=false` (simplified):\n- Account username: `$.data.finder_username`\n- Channel ID (sph short ID): `$.data.channel_id`\n- Section list (original section structure preserved): `$.data.sections[N].title`, `$.data.sections[N].items[M].title` / `.content`\n- Flattened "title→content" dict (most useful): `$.data.i...',
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Channels-V2-API/fetch_channel_info_api_v1_wechat_channels_v2_fetch_channel_info_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_channels/v2/fetch_channel_info",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
