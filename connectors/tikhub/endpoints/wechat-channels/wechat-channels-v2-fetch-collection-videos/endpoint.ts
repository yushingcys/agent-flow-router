// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Channels V2: Get WeChat Channels Collection Videos",
        summary: "Get WeChat Channels Collection Videos",
        description:
            "### Purpose:\n- Given a collection `topic_id` (from `fetch_user_collections`), return the video list inside that collection.\n- Each video carries a `media` object (`url` / `url_token` / `decode_key`) ready for download and decryption.\n- Supports pagination for more videos.\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n- ⚠️ Large-integer ID precision: IDs such as `id` / `topic_id` in the response are 64-bit big integers beyond JavaScript's safe-integer range (2^53-1). Always receive / pass such IDs as **strings** (parse JSON with json-bigint or read them as text), never through JS `Number`. Swagger UI rounds the trailing digits of huge integers in its docs view — this is expected and does not affect the actual data returned by the API.\n### Parameters:\n- topic_id: Collection ID (numeric, from `topic_id` of `fetch_user_collections`). E.g. `14616794565351966924` (People's Daily \"早安中国\" collection).\n- topic: Optional, collection name, improves hit rate. E.g. `早安中国`.\n- username: Optional, creator finder username (`v2_…@finder` format), improves hit rate.\n- last_buffer: Optional pagination cursor (base64), **leave empty for the first page**; when `down_continue` is truthy, pass the previous page's `last_buffer`.\n- topic_type: Optional, collection type, default 16 (align with the collection's `top...",
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Channels-V2-API/fetch_collection_videos_api_v1_wechat_channels_v2_fetch_collection_videos_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_channels/v2/fetch_collection_videos",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
