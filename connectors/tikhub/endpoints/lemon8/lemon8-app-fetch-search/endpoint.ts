// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Lemon8 App: Search API",
        summary: "Search API",
        description:
            "### Purpose:\n- Search API\n### Parameters:\n- query: Search keyword\n- max_cursor: Pagination parameter, can be obtained from the return result of the last request. It is empty for the first request, and the `max_cursor` returned by the last request is used for subsequent requests. You can judge whether there is more data by the `has_more` field in the return result.\n- filter_type: Search filter type, default is an empty string, optional values are as follows:\n    - Empty string: All (default using this parameter to search)\n    - video: Search only video\n    - posts: Search only posts\n- order_by: Search sort type, default is an empty string, optional values are as follows:\n    - Empty string: Relevance (default using this parameter to sort)\n    - popular: Sort by popularity\n    - recent: Sort from new to old\n- search_tab: Search type, default is `main`, optional values are as follows:\n    - main: Display as `Top` in the APP (comprehensive search, default using this parameter to search)\n    - user: Display as `Accounts` in the APP (search user accounts)\n    - hashtag: Display as `Hashtags` in the APP (search hashtags)\n    - article: Display as `Posts` in the APP (search articles)\n### Return:\n- Search results",
        docsUrl:
            "https://api.tikhub.io/#/Lemon8-App-API/fetch_search_api_v1_lemon8_app_fetch_search_get",
        categories: ["lemon8"],
    },
    request: { method: "GET", path: "/api/v1/lemon8/app/fetch_search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
