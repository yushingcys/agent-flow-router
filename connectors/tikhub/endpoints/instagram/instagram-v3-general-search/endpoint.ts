// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: General search (with pagination)",
        summary: "General search (with pagination)",
        description:
            "### Purpose:\n- Instagram general search API (with pagination)\n- Support pagination via next_max_id to fetch more search results\n- Returns blended results of users, hashtags, places, etc.\n### Parameters:\n- query: Search keyword\n- next_max_id: Pagination ID, omit for first request, get from previous response `data.next_max_id`\n- rank_token: Rank token, omit for first request, get from previous response `data.rank_token`\n- enable_metadata: Enable metadata\n### Return:\n- `data.num_results`: Number of results\n- `data.users`: User search results\n- `data.places`: Place search results\n- `data.hashtags`: Hashtag search results\n- `data.next_max_id`: Next page pagination ID (use as next_max_id in next request)\n- `data.rank_token`: Rank token (use as rank_token in next request)\n- `data.has_more`: Whether has more results\n### Notes:\n- ⚠️ **Known Issue**: General search results may contain duplicate data, this is a known behavior of Instagram API\n- When searching for hashtags, `query` must include the `#` prefix, e.g., use `#fashion` to search for the fashion hashtag\n- The `#` character must be URL-encoded as `%23` in the URL, e.g., `?query=%23fashion`\n- If using an HTTP client library (e.g., requests/httpx), just pass `#fashion` directly and the library will handle encoding automatically\n### Pagination usage:\n1. First request: Only pass `query` parameter\n2. Get `next_max_id` and `rank_token` from response\n3. Next request: Pass `query`, `next_max_id` and `rank_token`\n4. Repeat steps 2-3 ...",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/general_search_api_v1_instagram_v3_general_search_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/general_search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
