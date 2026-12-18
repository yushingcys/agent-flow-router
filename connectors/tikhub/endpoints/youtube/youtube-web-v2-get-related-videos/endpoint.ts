// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Get related videos",
        summary: "Get related videos",
        description:
            '### Purpose:\n- Get YouTube video\'s related content recommendations (recommended videos list)\n- Similar to the related videos shown on the right side of video playback page\n- Returns all recommended videos at once (typically 20-30 videos)\n\n### Parameters:\n- video_id: Video ID (recommended)\n- video_url: Full video URL (optional, ignored if video_id is provided)\n- need_format: Whether to format data (default true)\n  - true: Return formatted structured data (recommended)\n  - false: Return raw YouTube API structure (for debugging or custom parsing)\n\n### Returns:\n#### When need_format=true:\n- video_id: Current video ID\n- related_videos: Related videos list\n  - video_id: Related video\'s ID\n  - title: Video title\n  - author: Author name\n  - author_id: Author channel ID\n  - author_url: Author channel URL\n  - length_text: Video duration text (e.g., "3:45")\n  - length_seconds: Video duration in seconds\n  - view_count_text: View count text (e.g., "1.2M views")\n  - short_view_count_text: Short view count text (e.g., "1.2M")\n  - published_time_text: Published time text (e.g., "2 days ago")\n  - thumbnails: All resolution thumbnails\n  - rich_thumbnail: Moving thumbnail (if available)\n  - badges: Video badges (e.g., NEW, LIVE)\n  - owner_badges: Channel verification badges\n  - video_url: Video URL\n  - navigation_endpoint: Navigation endpoint\n- total_count: Total number of recommended videos\n\n#### When need_format=false:\n- video_id: Current video ID\n- related_videos: Raw lockupViewModel obje...',
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_related_videos_api_v1_youtube_web_v2_get_related_videos_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_related_videos",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
