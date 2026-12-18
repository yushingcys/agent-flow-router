// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Author Daily Link Score",
        summary: "Get Author Daily Link Score",
        description:
            "### Purpose:\n- Get a creator's daily link-score trend over a date range\n- Price: 0.002$ / time\n### Required:\n- o_author_id, link_score_type, start_date, end_date\n### Return:\n- Daily link-score trend data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_author_daily_link_score_api_v1_douyin_xingtu_v2_get_author_daily_link_score_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_author_daily_link_score",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.003 },
        },
    },
});
