// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Get live room gift list",
        summary: "Get live room gift list",
        description:
            "### Purpose:\n- Get live room gift list\n- room_id is optional parameter, if not provided, will get general gift list (as of August 15, 2025, there are 256 types of gifts)\n### Parameters:\n- room_id: Live room ID (optional)\n### Return:\n- Live room gift list data\n### Note:\n- The direct video CDN links returned by this interface require the returned `tt_chain_token` to be accessed, otherwise HTTP 403 will be returned.\n- When accessing a direct video CDN link, carry `Cookie: tt_chain_token={tt_chain_token}` in the request header, where `{tt_chain_token}` is the value returned by this interface.\n- **If a direct video CDN link still returns HTTP 403**:\n  1. Use the video link starting with `https://www.tiktok.com/aweme/v1/play/` from the response instead (found in the `UrlList` fields under `video`)\n  2. Send that link **without any Cookie** - carrying `tt_chain_token` will cause HTTP 403\n- If you need watermark-free video links that require no Cookie at all, use `/fetch_post_detail` or the interfaces under the TikTok APP V3 directory.",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_live_gift_list_api_v1_tiktok_web_fetch_live_gift_list_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/fetch_live_gift_list" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.025 },
        },
    },
});
