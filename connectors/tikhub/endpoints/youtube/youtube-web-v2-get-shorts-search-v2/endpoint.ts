// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub YouTube Web V2: Shorts search V2",
        summary: "Shorts search V2",
        description:
            "### Purpose:\n- Search specifically for YouTube Shorts\n- Returns cleaned structured data (compared to get_shorts_search which returns raw data)\n- Automatically filters non-Shorts content, returns only short videos\n- Supports pagination\n\n### Parameters:\n- keyword: Search keyword (required for first request)\n- continuation_token: Pagination token (from previous response)\n- upload_date: Upload date filter - last_hour/today/this_week/this_month/this_year\n- sort_by: Sort by - relevance/upload_date/view_count/rating\n\n### Returns:\n- shorts: Shorts list (video_id, title, views, author, channel_id, thumbnails, URL)\n- continuation_token: Next page token",
        docsUrl:
            "https://api.tikhub.io/#/YouTube-Web-V2-API/get_shorts_search_v2_api_v1_youtube_web_v2_get_shorts_search_v2_get",
        categories: ["youtube"],
    },
    request: {
        method: "GET",
        path: "/api/v1/youtube/web_v2/get_shorts_search_v2",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
