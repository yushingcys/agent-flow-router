// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Douyin Billboard: Fetch city hot list",
        summary: "Fetch city hot list",
        description:
            "### Purpose:\n- Get the city hot list\n### Parameters:\n- page: Page number\n- page_size: Number of items per page\n- order: Sorting method\n    - rank Sort by popularity\n    - rank_diff Sort by ranking change\n- city_code: City code, get from city list, empty for all\n- sentence_tag: Hot category tag, get from hot list category, multiple categories separated by commas, empty for all\n- keyword: Hot search term\n### Return:\n- City hot list",
        docsUrl:
            "https://api.tikhub.io/#/Douyin-Billboard-API/fetch_hot_city_list_api_v1_douyin_billboard_fetch_hot_city_list_get",
        categories: ["douyin"],
    },
    request: {
        method: "GET",
        path: "/api/v1/douyin/billboard/fetch_hot_city_list",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
