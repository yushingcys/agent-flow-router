// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub WeChat Channels V2: Get WeChat Channels Video Comments",
        summary: "Get WeChat Channels Video Comments",
        description:
            "### Purpose:\n- Get first-level comments of a video (with IP region / like count); pass `comment_id` to get second-level replies under that comment.\n- Supports pagination for more comments.\n- Price: $0.01 per request\n- ⏱️ Due to WeChat server latency, this endpoint responds slowly; please set your client request timeout to 30 seconds — a timeout that is too small may result in being billed without receiving the response.\n- ⚠️ Large-integer ID precision: IDs such as `comment_id` in the response are 64-bit big integers beyond JavaScript's safe-integer range (2^53-1). Always receive / pass such IDs as **strings** (parse JSON with json-bigint or read them as text), never through JS `Number`. Swagger UI rounds the trailing digits of huge integers in its docs view — this is expected and does not affect the actual data returned by the API.\n### Parameters:\n- object_id: Video objectId (numeric), e.g. `14941130915890399732`. From the video `id` of `fetch_user_videos` / `fetch_video_detail`.\n- last_buffer: Optional pagination cursor (base64). **Leave empty for the first page**; when `down_continue` is truthy, pass the previous page's `last_buffer`.\n- comment_id: Optional. To expand the replies of a comment, pass its `comment_id` (numeric); leave empty for the first-level page.\n- raw: Optional, default True. True=raw response; False=simplified parsed structure.\n### Return:\n- Comment list with pagination cursor\n\n### Response structure & JSON Path:\n#### `raw=false` (simplified):\n- Top le...",
        docsUrl:
            "https://api.tikhub.io/#/WeChat-Channels-V2-API/fetch_video_comments_api_v1_wechat_channels_v2_fetch_video_comments_post",
        categories: ["wechat"],
    },
    request: {
        method: "POST",
        path: "/api/v1/wechat_channels/v2/fetch_video_comments",
    },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
