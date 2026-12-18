// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Get crowd portrait",
        summary: "Get crowd portrait",
        description:
            "### Purpose:\n- Get crowd portrait analysis for a keyword\n### Parameters:\n- keyword: The keyword to analyze\n- start_date/end_date: Date range in YYYYMMDD\n- app_name: Platform, aweme=Douyin, toutiao=Toutiao\n### Return:\n- Gender, age, region, interest distributions and other portrait data",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_portrait_api_v1_douyin_index_fetch_portrait_post",
        categories: ["douyin"],
    },
    request: { method: "POST", path: "/api/v1/douyin/index/fetch_portrait" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
