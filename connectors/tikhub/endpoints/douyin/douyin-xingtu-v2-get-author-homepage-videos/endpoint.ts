// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Author Homepage Videos",
        summary: "Get Author Homepage Videos",
        description:
            "### Purpose:\n- Get creator homepage video list with pagination, including interaction rate,\n  finish rate and content theme labels per item\n- Can filter by star(sponsored) items and publish time range\n- Differs from `get_author_show_items`: paginated and filterable, returns total count\n- Price: 0.002$ / time\n### Parameters:\n- o_author_id: Creator ID\n- page: Page number, default 1\n- is_star_item: 1=star items only, 0=non-star only, omit=all\n- start_time: Publish start time, unix seconds, optional\n- end_time: Publish end time, unix seconds, optional\n### Return:\n- Video list data (items + pagination with total_count / has_more)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_author_homepage_videos_api_v1_douyin_xingtu_v2_get_author_homepage_videos_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_author_homepage_videos",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
