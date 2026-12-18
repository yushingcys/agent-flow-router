// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Xingtu V2: Get Author Daily Fans",
        summary: "Get Author Daily Fans",
        description:
            "### Purpose:\n- Get creator daily fans trend, with optional date range\n- Price: 0.002$ / time\n### Parameters:\n- author_id: Creator ID\n- platform_source: Platform source, default 1\n- start_date: Start date, format YYYYMMDD, optional\n- end_date: End date, format YYYYMMDD, optional\n- author_type: Author type, optional\n### Return:\n- Daily fans trend data (daily / delta, etc.)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Xingtu-V2-API/get_author_daily_fans_api_v1_douyin_xingtu_v2_get_author_daily_fans_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/xingtu_v2/get_author_daily_fans",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
