// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Xiaohongshu App V2: Search groups",
        summary: "Search groups",
        description:
            '### Purpose:\n- Search Xiaohongshu groups by keyword, supports pagination\n### Parameters:\n- keyword: Search keyword (required), e.g. "上海"\n- page_no: Page number, start from 0\n- search_id: Search ID, pass value from first search response for pagination\n- source: Source, default "unifiedSearchGroup"\n- is_recommend: Is recommend, 0=no, 1=yes\n### Return:\n- Search result data, including group list and pagination info\n### Pagination Guide:\n- First request: leave search_id empty (auto-generated), page_no pass 0\n- Next page: pass search_id from first search response, increment page_no',
        docsUrl:
            "https://api.tikhub.io/#/Xiaohongshu-App-V2-API/search_groups_api_v1_xiaohongshu_app_v2_search_groups_get",
        categories: ["xiaohongshu"],
    },
    request: {
        method: "GET",
        path: "/api/v1/xiaohongshu/app_v2/search_groups",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.01 },
        },
    },
});
