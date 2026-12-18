// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Get single video data V2",
        summary: "Get single video data V2",
        description:
            "### Purpose:\n- Get single video data\n### Parameters:\n- itemId: Video id\n- region: Region code, optional; affects content region, e.g. US/GB/JP/ID, default US.\n### Return:\n- Video data\n### Note:\n- The video CDN links returned by this interface require the `tt_chain_token` from the response to be accessed, otherwise HTTP 403 will be returned.\n- When requesting a video CDN link, carry `Cookie: tt_chain_token={tt_chain_token}` in the request header, where `{tt_chain_token}` is the value returned in the response.\n- Example request header: `Cookie: tt_chain_token=xxx`\n- If you need video links that can be accessed **without any Cookie**, use `/fetch_post_detail`.",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_post_detail_v2_api_v1_tiktok_web_fetch_post_detail_v2_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/fetch_post_detail_v2" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
