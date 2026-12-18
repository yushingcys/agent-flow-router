// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get post comments",
        summary: "Get post comments",
        description:
            '### Purpose:\n- Get YouTube post (community post) comments\n- Supports pagination for more comments\n\n### Parameters:\n\n#### Required (at least one):\n**post_id** (string) - Post ID, required for first request\n\n**continuation_token** (string) - Pagination token (from get_post_detail\'s comments_continuation_token or previous response)\n\n#### Optional:\n**language_code** (string, optional) - Language code, default `"zh-CN"`\n\n**country_code** (string, optional) - Country code, default `"US"`\n\n**need_format** (bool, optional) - Whether to format data, default `true`\n\n### Returns (need_format=true):\n- comments: Comments list\n  - comment_id, content, published_time, like_count, reply_count\n  - reply_continuation_token: Token for fetching replies\n  - author: Author info (channel_id, display_name, avatar_url, etc.)\n- continuation_token: Next page token\n\n### Usage Flow:\n1. First request: Pass post_id (or use comments_continuation_token from get_post_detail)\n2. Get continuation_token from response\n3. Next request: Pass continuation_token for more comments\n4. Use reply_continuation_token to get replies via get_post_comment_replies',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_post_comments_api_v1_youtube_web_v2_get_post_comments_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_post_comments",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
