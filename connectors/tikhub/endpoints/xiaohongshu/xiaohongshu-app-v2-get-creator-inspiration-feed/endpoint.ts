// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu App V2: Get creator inspiration feed",
        summary: "Get creator inspiration feed",
        description:
            '### Purpose:\n- Get creator center recommended inspiration feed, using cursor pagination\n### Parameters:\n- cursor: Pagination cursor, leave empty for first request, pass cursor value from previous response (e.g. "r_1", "r_2"...)\n- tab: Tab type, default 0\n- source: Source, default "creator_center"\n### Return:\n- Recommended inspiration feed data\n### Pagination Guide:\n- First request: leave cursor empty\n- Next page: pass cursor value from previous response',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-App-V2-API/get_creator_inspiration_feed_api_v1_xiaohongshu_app_v2_get_creator_inspiration_feed_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/app_v2/get_creator_inspiration_feed",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
