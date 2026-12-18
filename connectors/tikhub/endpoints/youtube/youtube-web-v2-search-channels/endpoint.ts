// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Search channels",
        summary: "Search channels",
        description:
            '### Purpose:\n- Search YouTube channels\n- Only returns channel-type search results (filters out videos, playlists, etc.)\n- Supports pagination to get more channels\n\n### Parameters:\n- keyword: Search keyword (required for first request)\n- continuation_token: Pagination token (optional, for next page)\n- need_format: Whether to format data (default true)\n  - true: Return formatted structured data (recommended)\n  - false: Return raw YouTube API structure (for debugging)\n\n### Returns:\n#### When need_format=true:\n- keyword: Search keyword\n- channels: Channels list\n  - channel_id: Channel ID (e.g., "UCjuNibFJ21MiSNpu8LZyV4w")\n  - title: Channel name\n  - handle: Channel custom handle (e.g., "@chaijing2023")\n  - subscriber_count_text: Subscriber count text (e.g., "1.11M subscribers")\n  - description: Channel description snippet\n  - thumbnails: Thumbnail list (multiple sizes)\n  - is_subscribed: Whether current user is subscribed to this channel (boolean)\n  - canonical_url: Channel canonical URL path (e.g., "/@chaijing2023")\n  - channel_url: Full channel URL (prefers custom URL)\n- continuation_token: Next page pagination token\n- has_more: Whether there are more channels\n- total_count: Current page channel count\n\n#### When need_format=false:\n- keyword: Search keyword\n- channels: Raw channelRenderer object list\n- continuation_token: Next page pagination token\n- has_more: Whether there are more channels\n- total_count: Current page channel count\n\n### Usage Flow:\n1. First request: Only pas...',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/search_channels_api_v1_youtube_web_v2_search_channels_get",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/api/v1/youtube/web_v2/search_channels" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
