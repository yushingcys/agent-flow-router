// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Channels V2: Convert Channel ID to Finder Username",
        summary: "Convert Channel ID to Finder Username",
        description:
            "### Purpose:\n- Resolve a publicly visible Channel ID (`sph…` short ID) into a finder username (`v2_…@finder`).\n- With the username you can then call `fetch_user_videos`, `fetch_channel_info`, `fetch_user_profile`, etc.\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n### Parameters:\n- channel_id: Channel ID (`sph…` short ID), e.g. `sphi9BjV8GK0Zsl` (People's Daily). Must start with `sph`.\n- raw: Optional, default True. True=raw response; False=simplified parsed structure.\n### Return:\n- Resolved finder username plus account nickname and description\n\n### Response structure & JSON Path:\n#### `raw=false` (simplified):\n- Input echo: `$.data.channel_id`\n- Resolved finder username (feed directly into downstream endpoints): `$.data.username`\n- Account nickname (search highlight markers stripped): `$.data.nickname`\n- Account description: `$.data.desc` (may be null)\n- On miss: `$.data.username` is null with an explanation at `$.data.error`\n#### `raw=true` (raw):\n- Result groups: `$.data.data[N]` (each group has `type` + `items[]` / `subBoxes[].items[]`)\n- Finder username inside account items: `$.data.data[N].items[M].jumpInfo.userName` or `$.data.data[N].items[M].noticeParam.finderUsername`\n- Title / description: `$.data.data[N].items[M].title` / `.desc`\n- Others: `$.data.query` (query echo), `$.data...",
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Channels-V2-API/fetch_channel_id_to_username_api_v1_wechat_channels_v2_fetch_channel_id_to_username_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_channels/v2/fetch_channel_id_to_username",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
