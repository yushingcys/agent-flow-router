// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Item Play Count",
        summary: "Get Item Play Count",
        description:
            "### Purpose:\n- Get play count (watch_cnt) and full details of a single video (item);\n  play count is surfaced at the top level for convenience\n- Note: watch_cnt is the total play count INCLUDING paid promotion (ad boost),\n  returned with video details; for organic (non-promoted) play count, use Douyin\n  App V3 `/api/v1/douyin/app/v3/fetch_video_statistics`\n- Price: 0.002$ / time\n### Parameters:\n- item_id: Video (item) ID\n- platform_source: Platform source, default 1\n- need_cover_url: Whether to return cover URL, default true\n### Return:\n- exist: Whether the video exists (false if deleted / invalid ID)\n- watch_cnt: Play count (int), null if unavailable\n- stats: Full stats block (like/comment/share/favorite/interaction rate/avg watch duration)\n- item: Full video details (title/cover/duration/create time/author ID, etc.)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_item_play_count_api_v1_douyin_xingtu_v2_get_item_play_count_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_item_play_count",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
