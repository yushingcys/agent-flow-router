// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Index: Brand search suggest",
        summary: "Brand search suggest",
        description:
            "### Purpose:\n- Get brand search auto-complete suggestion list\n### Parameters:\n- keyword: Brand name keyword\n### Return:\n- Matched brand list (brand name, category ID, etc.)",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Index-API/fetch_brand_suggest_api_v1_douyin_index_fetch_brand_suggest_post",
        categories: ["douyin"],
    },
    request: {
        method: "POST",
        path: "/api/v1/douyin/index/fetch_brand_suggest",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
