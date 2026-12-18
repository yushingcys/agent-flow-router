// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Channels V2: Search Videos Within a WeChat Channel",
        summary: "Search Videos Within a WeChat Channel",
        description:
            "### Purpose:\n- In-channel search: search a creator's published videos by keyword **within that channel only**.\n- **Single page per call.** When `continue_flag=1` and `next_cursor` is non-empty, pass `next_cursor` back verbatim as the `cursor` parameter to get the next page.\n- `next_cursor` is an **opaque string** — do not parse or concatenate it. Upstream seals it (older versions leaked search-session state in plaintext).\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n- ⚠️ Large-integer ID precision: IDs such as `doc_id` in the response are 64-bit big integers beyond JavaScript's safe-integer range (2^53-1). Always receive / pass such IDs as **strings** (parse JSON with json-bigint or read them as text), never through JS `Number`. Swagger UI rounds the trailing digits of huge integers in its docs view — this is expected and does not affect the actual data returned by the API.\n### Parameters:\n- username: Creator finder username (`v2_…@finder` format). E.g. `v2_060000231003b20faec8c6e4811dc1d4c602ee30b0771bbcf220c67926bb76ab7702ac335a53@finder` (People's Daily).\n- keyword: Keyword to search within the channel (1-100 chars after trimming). E.g. `新闻`.\n- raw: Optional, default True. True=raw search response; False=simplified parsed structure.\n### Return:\n- In-channel search hit list\n\n### Respo...",
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Channels-V2-API/fetch_search_channel_videos_api_v1_wechat_channels_v2_fetch_search_channel_videos_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_channels/v2/fetch_search_channel_videos",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
