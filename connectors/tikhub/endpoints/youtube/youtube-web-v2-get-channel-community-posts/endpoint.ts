// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get channel community posts",
        summary: "Get channel community posts",
        description:
            '### Purpose:\n- Get YouTube channel\'s community posts list\n- Supports pagination via continuation_token\n\n### Parameters:\n\n#### Required:\n**channel_id** (string)\n- **Purpose**: Channel ID\n- **How to get**: Extract from channel URL, e.g., `https://www.youtube.com/channel/UCkRfArvrzheW2E7b6SVT7vQ`\n- **Example**: `"UCkRfArvrzheW2E7b6SVT7vQ"`\n\n#### Optional:\n**language_code** (string, optional) - Language code, default `"zh-CN"`\n\n**country_code** (string, optional) - Country code, default `"US"`\n\n**continuation_token** (string, optional) - Pagination token for next page\n\n**need_format** (bool, optional) - Whether to format data, default `true`\n\n### Returns:\n#### When need_format=true:\n- channel_id: Channel ID\n- posts: Posts list\n  - post_id: Post ID\n  - post_url: Post URL\n  - author_name: Author name\n  - author_channel_id: Author channel ID\n  - author_url: Author channel URL\n  - author_thumbnails: Author avatar thumbnails\n  - content_text: Post text content\n  - published_time: Published time (relative)\n  - vote_count: Like count\n  - comment_count: Comment count\n  - attachment: Attachment (image/multi_image/video/poll, may be null)\n- continuation_token: Next page pagination token\n- has_more: Whether there are more posts\n- total_count: Current page post count\n\n#### When need_format=false:\n- Returns raw response data\n\n### Usage Flow:\n1. First request: Only pass channel_id parameter\n2. Get continuation_token from response\n3. Next request: Pass channel_id and continuation_token\n4. Re...',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_channel_community_posts_api_v1_youtube_web_v2_get_channel_community_posts_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_channel_community_posts",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
