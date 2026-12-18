// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get relation word analysis",
        summary: "Get relation word analysis",
        description:
            "### Purpose:\n- Get relation word analysis for a keyword, including search and content relation words\n- Shows relation word graph and ranking\n### Parameters:\n- keyword: The keyword to analyze\n- start_date: Start date (recommend Monday), format YYYYMMDD\n- end_date: End date (**must be a Sunday**), format YYYYMMDD\n- app_name: Platform, aweme=Douyin, toutiao=Toutiao\n### Note:\n- **The end_date must be a Sunday**, e.g. start_date=20260330, end_date=20260405 (Sunday)\n- If end_date is not a Sunday, the API may return empty data\n### Return:\n- Search relation words, content relation words, relation word graph data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_relation_word_api_v1_douyin_index_fetch_relation_word_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_relation_word",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
