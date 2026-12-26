// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Bilibili Huahuo: Get collaboration-experience industries",
        summary: "Get collaboration-experience industries",
        description:
            "### Purpose:\n- Retrieve detailed industries used by collaboration-experience filters on\n  non-general strategy panels. For the general panel (`panel_type=0`), use\n  `square_static_info.data.industry_tree` instead.\n\n### Parameters:\n- `industry_type`: Required business industry: `1` gaming, `2` personal\n  care/small appliances, `3` digital appliances, `4` automotive,\n  `5` food and beverage, or `6` internet services.\n\n### Returns:\n- Put selected IDs in `search_upper.cooperate_experience_industry_ids`.\n- Also set `search_upper.cooperate_experience_type`: without selected\n  industries, use `3`=no experience in the current industry, `1`=some current-\n  industry experience, `2`=extensive current-industry experience, or `4`=other-\n  industry experience. With selected industries, use only `1` or `2`.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-Huahuo-API/cooperate_experience_industry_api_v1_bilibili_huahuo_cooperate_experience_industry_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/huahuo/cooperate_experience_industry",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.006 },
        },
    },
});
