// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get user video collection detail",
        summary: "Get user video collection detail",
        description:
            "### Purpose:\n- Get detailed content of specified collection, including video list.\n### Parameters:\n- cid: Collection ID (required, get from fetch_user_video_collection_list)\n- cursor: Pagination cursor, pass empty for first request, use returned cursor for subsequent\n- tab_code: Sort type (0=default, 1=hottest, 2=latest)\n### Return:\n- Collection info and video list, including video title, cover, duration, views\n- Contains next_cursor and has_more fields for pagination\n### Note:\n- Cursors for different sorting methods are not universal, switching sorting requires restarting pagination",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_user_video_collection_detail_api_v1_weibo_web_v2_fetch_user_video_collection_detail_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_user_video_collection_detail",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
