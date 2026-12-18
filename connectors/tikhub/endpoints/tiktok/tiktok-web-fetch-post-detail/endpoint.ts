// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub TikTok Web: Get single video data",
        summary: "Get single video data",
        description:
            "### Purpose:\n- Get single video data\n### Parameters:\n- itemId: Video id\n- region: Region code, optional; affects content region, e.g. US/GB/JP/ID, default US.\n### Return:\n- Video data\n### Note:\n- The video links returned by this interface can be accessed directly **without any Cookie**.\n- `video.playAddr`, `video.downloadAddr` and the **first** link in each `UrlList` under `video` are all directly accessible.\n- Do **not** send `tt_chain_token` when requesting these links - doing so will cause HTTP 403.\n- The remaining links in `UrlList` require additional credentials and are not recommended.\n- If you need more complete video metadata fields, use `/fetch_post_detail_v2`.",
        docsUrl:
            "https://api.tikhub.io/#/TikTok-Web-API/fetch_post_detail_api_v1_tiktok_web_fetch_post_detail_get",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/api/v1/tiktok/web/fetch_post_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
