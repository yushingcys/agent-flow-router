// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get single post data",
        summary: "Get single post data",
        description:
            '### Purpose:\n- Get detailed information of a specific Weibo post, including content, author, interaction data.\n### Parameters:\n- id: Weibo post ID (required)\n- is_get_long_text: Whether to get full text of long posts (default "true")\n### Return:\n- Post detailed data, including full text, images, videos, likes, comments, reposts count',
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_post_detail_api_v1_weibo_web_v2_fetch_post_detail_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/web_v2/fetch_post_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
