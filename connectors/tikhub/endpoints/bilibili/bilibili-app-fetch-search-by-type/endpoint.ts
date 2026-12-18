// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili App: search by type",
        summary: "search by type",
        description:
            "### Purpose:\n-  search by type\n### Parameters:\n- keyword: Search keyword (required)\n- search_type: Search type\n    - video: Videos\n    - bangumi: Anime\n    - pgc: Movies/TV\n    - live: Live streams\n    - article: Articles\n    - user: Users\n- cursor: Pagination cursor. Leave empty for the first page; for the next page pass\n  back `data.pagination.next` from the previous response. This endpoint uses cursor\n  pagination and does not support random access by page number.\n- page_size: Results per page\n- order: Sort order\n    - 0: Comprehensive\n    - 1: Latest\n    - 2: Play count\n    - 3: Danmaku count\n### Return:\n- Search results\n- Next-page cursor: `$.data.data.pagination.next`; pass it back as `cursor` on the next\n  request. When this field is absent (pagination is omitted on the last page) or empty,\n  there is no more data and you should stop paginating.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-App-API/fetch_search_by_type_api_v1_bilibili_app_fetch_search_by_type_get",
        categories: ["bilibili"],
    },
    request: {
        method: "GET",
        path: "/api/v1/bilibili/app/fetch_search_by_type",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
