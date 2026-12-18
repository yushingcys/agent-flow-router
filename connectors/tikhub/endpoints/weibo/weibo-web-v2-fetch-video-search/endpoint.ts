// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Weibo Web V2: 视频搜索（热门/全部）/Weibo video search (hot/all)",
        summary: "视频搜索（热门/全部）/Weibo video search (hot/all)",
        description:
            "### Purpose:\n- Search Weibo video content, supports hot and all modes.\n### Parameters:\n- query: Search keyword (required)\n- mode: Search mode hot=popular / all=all (default hot)\n- page: Page number (default 1)\n### Return:\n- Video list with weibo ID, author, content, video URL, interaction data\n### Note:\n- Video playback requires setting Referer=https://weibo.com/",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_video_search_api_v1_weibo_web_v2_fetch_video_search_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/web_v2/fetch_video_search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
