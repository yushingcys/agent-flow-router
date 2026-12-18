// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo Web V2: Get hot ranking timeline",
        summary: "Get hot ranking timeline",
        description:
            '### Purpose:\n- Get various types of hot ranking content from Weibo platform.\n### Parameters:\n- ranking_type: Ranking type (required)\n    - hour: Hourly ranking\n    - yesterday: Yesterday ranking\n    - day_before: Day before ranking\n    - week: Weekly ranking\n    - male: Male ranking\n    - female: Female ranking\n- max_id: Pagination cursor, pass "0" for first request\n- count: Count (default 10)\n### Return:\n- Hot post list, including post content, author info, interaction data\n### Note:\n- Different rankings have different update frequencies: hourly has highest real-time relevance, weekly has high influence',
        docsUrl:
            "https://api.tikhub.io/#/Weibo-Web-V2-API/fetch_hot_ranking_timeline_api_v1_weibo_web_v2_fetch_hot_ranking_timeline_get",
        categories: ["weibo"],
    },
    request: {
        method: "GET",
        path: "/api/v1/weibo/web_v2/fetch_hot_ranking_timeline",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
