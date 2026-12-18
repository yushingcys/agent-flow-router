// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Reddit APP: Fetch Reddit APP Search Typeahead Suggestions",
        summary: "Fetch Reddit APP Search Typeahead Suggestions",
        description:
            '### Purpose:\n- Fetch autocomplete suggestions for the Reddit APP search box, including recommended subreddits, users, and search terms\n### Parameters:\n- query: Search keyword, the search text being typed\n- safe_search: Safe search setting, options are "unset" or "strict"\n- allow_nsfw: Whether to allow NSFW (adult) content display, "0" means disallow, "1" means allow\n### Returns:\n- JSON data of search suggestions containing the following types:\n  - Related subreddits\n  - Related users\n  - Search term suggestions\n  - Trending topics',
        docsUrl:
            "https://api.tikhub.io/#/Reddit-APP-API/fetch_search_typeahead_api_v1_reddit_app_fetch_search_typeahead_get",
        categories: ["reddit"],
    },
    request: {
        method: "GET",
        path: "/api/v1/reddit/app/fetch_search_typeahead",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
