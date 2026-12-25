// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili Huahuo: Get X-Huo creator rankings",
        summary: "Get X-Huo creator rankings",
        description:
            "### Purpose:\n- Retrieve X-Huo creator rankings for a selected industry and period for\n  creator selection and industry trend analysis.\n\n### Parameters:\n- `x_huo_industry_id`: Required industry ID from\n  `x_huo_industry_drop?scene=1`; prefer the second-level ID when available.\n- `rank_date_type`: `1` monthly or `2` quarterly.\n- `rank_date`: Ranking period in `YYYY-MM` format from `x_huo_date_options`;\n  omit it to use the latest completed period.\n- `page`: One-based page number.\n\n### Returns:\n- Creator ranks, profiles, industry relevance, content-influence metrics,\n  and pagination information.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/popular_up_x_huo_api_v1_bilibili_huahuo_popular_up_x_huo_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/popular_up_x_huo",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
