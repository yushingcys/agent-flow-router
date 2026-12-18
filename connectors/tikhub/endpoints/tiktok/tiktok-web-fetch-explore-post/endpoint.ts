// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Get explore video data",
        summary: "Get explore video data",
        description:
            "### Purpose:\n- Get explore video data\n### Parameters:\n- categoryType: Video category\n    - 100: Animation and comics\n    - 101: Performance\n    - 102: Beauty care\n    - 103: Game\n    - 104: Comedy\n    - 105: Daily life\n    - 106: Family\n    - 107: Emotional relationship\n    - 108: Drama\n    - 109: Dress up\n    - 110: Dubbing\n    - 111: Food\n    - 112: Sports\n    - 113: Animals\n    - 114: Society\n    - 115: Car\n    - 116: Education\n    - 117: Fitness and health\n    - 118: Technology\n    - 119: Singing and dancing\n    - 120: All\n- count: Number per page\n### Return:\n- Video data\n### Note:\n- The direct video CDN links returned by this interface require the returned `tt_chain_token` to be accessed, otherwise HTTP 403 will be returned.\n- When accessing a direct video CDN link, carry `Cookie: tt_chain_token={tt_chain_token}` in the request header, where `{tt_chain_token}` is the value returned by this interface.\n- **If a direct video CDN link still returns HTTP 403**:\n  1. Use the video link starting with `https://www.tiktok.com/aweme/v1/play/` from the response instead (found in the `UrlList` fields under `video`)\n  2. Send that link **without any Cookie** - carrying `tt_chain_token` will cause HTTP 403\n- If you need watermark-free video links that require no Cookie at all, use `/fetch_post_detail` or the interfaces under the TikTok APP V3 directory.",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_explore_post_api_v1_tiktok_web_fetch_explore_post_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/fetch_explore_post" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
