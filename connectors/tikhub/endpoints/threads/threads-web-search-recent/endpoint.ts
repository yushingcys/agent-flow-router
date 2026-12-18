// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Threads Web: Search recent content (no pagination)",
        summary: "Search recent content (no pagination)",
        description:
            "### Purpose:\n- Search Threads recent content\n- Price: 0.002$ / time\n\n### ⚠️ No pagination\n- A single call returns all available data (~25 items). There is no way to fetch more.\n- The `end_cursor` parameter is reserved and currently has no effect — do not rely on it.\n\n### Parameters:\n- query: Search query, for example: bitcoin\n- end_cursor: Pagination cursor. No pagination supported; passing it has no effect\n### Return:\n- Search result data, including:\n    - threads: Post list\n    - next_cursor: Next page cursor (always null)\n    - has_more: Has more data",
        docsUrl:
            "https://api.tikhub.io/#/Threads-Web-API/search_recent_api_v1_threads_web_search_recent_get",
        categories: ["threads"],
    },
    request: { method: "GET", path: "/api/v1/threads/web/search_recent" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
