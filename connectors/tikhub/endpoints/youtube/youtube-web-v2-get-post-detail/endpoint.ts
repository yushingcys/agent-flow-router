// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get post detail",
        summary: "Get post detail",
        description:
            '### Purpose:\n- Get YouTube post (community post) detail information\n- Includes post content, attachments, engagement data\n\n### Parameters:\n\n#### Required:\n**post_id** (string)\n- **Purpose**: Post ID\n- **How to get**: Extract from post URL, e.g., `https://www.youtube.com/post/UgkxiCSRfD6g7SPlWGPDa3vbP7aIsytXRkvy`\n- **Example**: `"UgkxiCSRfD6g7SPlWGPDa3vbP7aIsytXRkvy"`\n\n#### Optional:\n**language_code** (string, optional) - Language code, default `"zh-CN"`\n\n**country_code** (string, optional) - Country code, default `"US"`\n\n**need_format** (bool, optional) - Whether to format data, default `true`\n\n### Returns:\n#### When need_format=true:\n- post: Post detail\n  - post_id: Post ID\n  - post_url: Post URL\n  - author_name: Author name\n  - author_channel_id: Author channel ID\n  - author_url: Author channel URL\n  - author_thumbnails: Author avatar thumbnails\n  - content_text: Post text content\n  - published_time: Published time (relative)\n  - vote_count: Like count\n  - comment_count: Comment count\n  - attachment: Attachment data (image/multi_image/video/poll, may be null)\n- channel_metadata: Channel metadata (name, description, URL, etc.)\n- comments_continuation_token: Comments pagination token\n\n#### When need_format=false:\n- Returns raw data\n\n### Notes:\n- post_id starts with "Ugk"\n- Post attachments support: image, multi_image, video, poll types',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_post_detail_api_v1_youtube_web_v2_get_post_detail_get",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/api/v1/youtube/web_v2/get_post_detail" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
