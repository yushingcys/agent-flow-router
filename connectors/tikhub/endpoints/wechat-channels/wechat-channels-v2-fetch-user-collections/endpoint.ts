// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Channels V2: Get WeChat Channels User Collections",
        summary: "Get WeChat Channels User Collections",
        description:
            "### Purpose:\n- Get the \"Collections\" list on a creator's homepage. Pass each collection's `topic_id` to `fetch_collection_videos` to get its videos.\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n- ⚠️ Large-integer ID precision: IDs such as `topic_id` in the response are 64-bit big integers beyond JavaScript's safe-integer range (2^53-1). Always receive / pass such IDs as **strings** (parse JSON with json-bigint or read them as text), never through JS `Number`. Swagger UI rounds the trailing digits of huge integers in its docs view — this is expected and does not affect the actual data returned by the API.\n### Parameters:\n- username: WeChat Channels finder username (`v2_…@finder` format). E.g. `v2_060000231003b20faec8c6e4811dc1d4c602ee30b0771bbcf220c67926bb76ab7702ac335a53@finder` (People's Daily).\n- raw: Optional, default True. True=raw response; False=simplified parsed structure.\n### Return:\n- Collection list\n\n### Response structure & JSON Path:\n#### `raw=false` (simplified, snake_case):\n- `$.data.username` — finder username\n- `$.data.count` — total collections (e.g. 6)\n- `$.data.collections[]` — collection array, per item (N is the index):\n    - `$.data.collections[N].topic_id` — collection ID (numeric, pass to `fetch_collection_videos`, e.g. `14616794565351966924`)\n    - `$.data.colle...",
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Channels-V2-API/fetch_user_collections_api_v1_wechat_channels_v2_fetch_user_collections_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_channels/v2/fetch_user_collections",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
