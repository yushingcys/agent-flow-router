// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get channel shorts",
        summary: "Get channel shorts",
        description:
            '### Purpose:\n- Get YouTube channel\'s Shorts (short videos) list\n- Supports pagination to get more shorts\n\n### Parameters:\n- channel_id: Channel ID (recommended, e.g., UCuAXFkgsw1L7xaCfnd5JJOw)\n- channel_url: Channel URL (optional, ignored if channel_id is provided)\n- continuation_token: Pagination token (optional, for next page)\n- need_format: Whether to format data (default true)\n  - true: Return formatted structured data (recommended)\n  - false: Return raw YouTube API structure (for debugging)\n\n### Returns:\n#### When need_format=true:\n- channel_id: Channel ID\n- shorts: Shorts list\n  - video_id: Short video ID\n  - title: Title\n  - view_count_text: View count text (e.g., "1.2M views")\n  - thumbnails: Thumbnail list\n  - accessibility_text: Accessibility description text\n  - video_url: Short video URL\n- continuation_token: Next page pagination token\n- has_more: Whether there are more shorts\n- total_count: Current page shorts count\n\n#### When need_format=false:\n- channel_id: Channel ID\n- shorts: Raw reelItemRenderer object list\n- continuation_token: Next page pagination token\n- has_more: Whether there are more shorts\n- total_count: Current page shorts count\n\n### Usage Flow:\n1. First request: Only pass channel_id parameter\n2. Get continuation_token from response\n3. Next request: Pass channel_id and continuation_token\n4. Repeat steps 2-3 until has_more is false\n\n### Notes:\n- Each page typically returns around 30 shorts\n- ⚠️ Currently does not support @username format, please us...',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_channel_shorts_api_v1_youtube_web_v2_get_channel_shorts_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_channel_shorts",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
