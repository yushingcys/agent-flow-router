// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu: Get Author Homepage Videos V1",
        summary: "Get Author Homepage Videos V1",
        description:
            "### Purpose:\n- Get the video list on a Xingtu author's homepage\n- Price: 0.02$ / time\n### Parameters:\n- oAuthorId: Xingtu author ID, for example: 7386881810501730341\n- page: Page number, starts from 1, returns 20 items per page\n- videoType: Traffic type, optional values:\n    - `ALL`: All videos (default)\n    - `PERSONAL`: Personal videos\n    - `XINGTU`: Xingtu videos\n- onlyAssign: Whether to return only assigned videos, default false\n### Return:\n- Video list data, including:\n    - items: Video list, each with item_id, title, cover_uri, url, create_time, duration,\n      watch_cnt, like_cnt, comment_cnt, finish_rate, interact_rate, etc.\n    - pagination: Pagination info with page, limit, total_count, has_more\n\n### Note:\n- `platform_source` and `platform_channel` default to 1 upstream and do not need to be\n  passed — the platform is matched automatically from `oAuthorId`.",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-API/author_homepage_videos_v1_api_v1_douyin_xingtu_author_homepage_videos_v1_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu/author_homepage_videos_v1",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
