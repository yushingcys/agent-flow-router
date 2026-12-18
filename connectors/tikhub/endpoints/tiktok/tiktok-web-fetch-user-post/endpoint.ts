// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Get user posts",
        summary: "Get user posts",
        description:
            "### Purpose:\n- Get user posts\n### Parameters:\n- secUid: User secUid\n- cursor: Page cursor. Pass 0 for the first request, then pass the `cursor` value returned by the previous response.\n- count: Number per page, default is 15, maximum is 15. Values above 15 are treated as 15.\n- coverFormat: Cover format, default is 2, optional values are 1 or 2.\n- post_item_list_request_type: Sort type. Deprecated - any value returns posts ordered from newest to oldest.\n### Return:\n- User posts, ordered from newest to oldest\n- `cursor`: Cursor for the next page, use together with `hasMore`\n- `hasMore`: Whether more posts are available; `false` means the last page has been reached\n- Consecutive pages may contain a few overlapping posts; de-duplicate by post `id` before counting or storing\n### Note:\n- The direct video CDN links returned by this interface require the returned `tt_chain_token` to be accessed, otherwise HTTP 403 will be returned.\n- When accessing a direct video CDN link, carry `Cookie: tt_chain_token={tt_chain_token}` in the request header, where `{tt_chain_token}` is the value returned by this interface.\n- **If a direct video CDN link still returns HTTP 403**:\n  1. Use the video link starting with `https://www.tiktok.com/aweme/v1/play/` from the response instead (found in the `UrlList` fields under `video`)\n  2. Send that link **without any Cookie** - carrying `tt_chain_token` will cause HTTP 403\n- If you need watermark-free video links that require no Cookie at all, use `/fetc...",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_user_post_api_v1_tiktok_web_fetch_user_post_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/fetch_user_post" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
