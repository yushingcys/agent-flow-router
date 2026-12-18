// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: General search V2",
        summary: "General search V2",
        description:
            "### Purpose:\n- Search YouTube videos, Shorts, channels, and playlists\n- Returns cleaned structured data (compared to get_general_search which returns raw data)\n- Supports multiple filter conditions and sorting options\n- Supports pagination for loading more results\n\n### Parameters:\n- keyword: Search keyword (required for first request)\n- continuation_token: Pagination token (pass from previous response for next page)\n- upload_date: Upload date filter - last_hour/today/this_week/this_month/this_year\n- type: Result type filter - video/channel/playlist/movie\n- duration: Video duration filter - short(<4min)/medium(4-20min)/long(>20min)\n- features: Feature filter (comma separated) - live/4k/hd/subtitles/creative_commons/360/vr180/3d/hdr\n- sort_by: Sort by - relevance/upload_date/view_count/rating\n\n### Returns:\n- videos: Video list (title, duration, views, author, channel_id, thumbnails, etc.)\n- shorts: Shorts video list\n- channels: Channel list\n- playlists: Playlist list\n- continuation_token: Next page token\n- completion_suggestions: Search suggestions\n\n### Usage flow:\n1. First search with keyword (optional filter params)\n2. Load more by passing continuation_token from previous response",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_general_search_v2_api_v1_youtube_web_v2_get_general_search_v2_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_general_search_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
