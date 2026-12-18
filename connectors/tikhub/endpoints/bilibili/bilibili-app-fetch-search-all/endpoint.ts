// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Bilibili App: search all",
        summary: "search all",
        description:
            "### Purpose:\n-  search all (returns all types of search results)\n### Parameters:\n- keyword: Search keyword (required)\n- cursor: Pagination cursor. Leave empty for the first page; for the next page pass\n  back `data.pagination.next` from the previous response. This endpoint uses cursor\n  pagination and does not support random access by page number.\n- page_size: Results per page\n- order: Sort order (0=comprehensive)\n### Return:\n- Search results including nav (category navigation), item (results), pagination, etc.\n- Next-page cursor: `$.data.data.pagination.next`; pass it back as `cursor` on the next\n  request. When this field is absent (pagination is omitted on the last page) or empty,\n  there is no more data and you should stop paginating.",
        docsUrl:
            "https://api.tikhub.io/#/Bilibili-App-API/fetch_search_all_api_v1_bilibili_app_fetch_search_all_get",
        categories: ["bilibili"],
    },
    request: { method: "GET", path: "/api/v1/bilibili/app/fetch_search_all" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
