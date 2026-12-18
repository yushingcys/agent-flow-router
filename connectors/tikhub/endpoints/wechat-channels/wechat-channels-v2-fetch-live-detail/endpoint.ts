// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Channels V2: Get WeChat Channels Live Detail",
        summary: "Get WeChat Channels Live Detail",
        description:
            "### Purpose:\n- Pass a live `live_id` to get live-room detail: anchor info, live status, online count, replay info, etc.\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n- ⚠️ Large-integer ID precision: IDs such as `live_id` in the response are 64-bit big integers beyond JavaScript's safe-integer range (2^53-1). Always receive / pass such IDs as **strings** (parse JSON with json-bigint or read them as text), never through JS `Number`. Swagger UI rounds the trailing digits of huge integers in its docs view — this is expected and does not affect the actual data returned by the API.\n### Parameters:\n- live_id: Live ID (numeric). Source: replay items of `fetch_live_history`, live entry, or live share. E.g. `2078950291205875194`.\n- scene: Optional, entry scene, default 5.\n- finder_username: Optional, anchor finder username (`v2_…@finder` format), improves hit rate. E.g. `v2_060000231003b20faec8cae1811ac4d5c702ea32b0771737aa785454f7f8177114cc4d248d66@finder` (Huxiu).\n- raw: Optional, default True. True=raw response; False=simplified parsed structure.\n### Return:\n- Live room detail\n\n### Response structure & JSON Path:\n#### `raw=false` (simplified, snake_case):\n- `$.data.live_id` — live ID; `$.data.object_id` — associated video objectId (may be empty string)\n- `$.data.anchor_nickname` / `$.data.ancho...",
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Channels-V2-API/fetch_live_detail_api_v1_wechat_channels_v2_fetch_live_detail_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_channels/v2/fetch_live_detail",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
