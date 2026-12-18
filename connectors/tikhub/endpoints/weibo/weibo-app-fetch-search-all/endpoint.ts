// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Weibo App: Comprehensive search",
        summary: "Comprehensive search",
        description:
            "### Purpose:\n- Comprehensive search in Weibo, return related content. Supports multiple search types.\n### Parameters:\n- query: Search keyword (required)\n- page: Page number, starts from 1 (default 1)\n- search_type: Search type\n    - 1: General/All (default)\n    - 61: Realtime\n    - 3: Users\n    - 64: Videos\n    - 63: Images\n    - 62: Following\n    - 60: Hot\n    - 21: Whole network\n    - 38: Topics\n    - 98: Super topics\n    - 92: Places/Locations\n    - 97: Products/Goods\n### Return:\n- Search result list, including post content, author info, images, videos, etc.\n### Note:\n- Search results sorted by relevance\n- Only use page parameter for pagination",
        docsUrl:
            "https://api.tikhub.io/#/Weibo-App-API/fetch_search_all_api_v1_weibo_app_fetch_search_all_get",
        categories: ["weibo"],
    },
    request: { method: "GET", path: "/api/v1/weibo/app/fetch_search_all" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
