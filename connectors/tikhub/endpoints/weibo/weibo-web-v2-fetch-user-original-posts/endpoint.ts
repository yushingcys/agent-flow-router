// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get Weibo user original posts",
        summary: "Get Weibo user original posts",
        description:
            "### Purpose:\n- Get original posts published by specified user (excluding reposts).\n### Parameters:\n- uid: User ID (required)\n- page: Page number, starts from 1 (default 1)\n- since_id: Pagination identifier (first page must get from fetch_user_posts)\n### Return:\n- Original post list, including content, images, videos, interaction data\n### Note:\n- Difference from fetch_user_posts: this API only returns original posts, excludes reposts\n- since_id must be obtained from fetch_user_posts first, required for first page, not needed for subsequent pages",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_user_original_posts_api_v1_weibo_web_v2_fetch_user_original_posts_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_user_original_posts",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
