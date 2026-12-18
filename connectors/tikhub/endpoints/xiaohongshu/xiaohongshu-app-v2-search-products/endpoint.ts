// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu App V2: Search products",
        summary: "Search products",
        description:
            '### Purpose:\n- Search Xiaohongshu products by keyword, returns 20 results per page, supports pagination\n### Parameters:\n- keyword: Search keyword (required), e.g. "手机壳"\n- page: Page number, start from 1\n- search_id: Search ID, pass value from first search response for pagination\n- source: Source, default "explore_feed"\n### Return:\n- Search result data, including product list and pagination info\n### Pagination Guide:\n- First request: only pass keyword and page\n- Next page: pass search_id from first search response',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-App-V2-API/search_products_api_v1_xiaohongshu_app_v2_search_products_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/app_v2/search_products",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
