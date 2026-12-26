// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Threads Web: Search profiles V2",
        summary: "Search profiles V2",
        description:
            "### Purpose:\n- Search Threads profiles by keyword\n\n### Parameters:\n- query: Search keyword, for example jlo\n- end_cursor: Optional pagination cursor. Omit on the first page, then pass next_cursor from the previous page\n\n### Pagination:\n- Pages cover only the profiles found in the initial search, deduplicated by pk, with up to 20 profiles per page.\n- When has_more is true, use next_cursor with the same query to get the next page.\n- Results are available for one hour. Start a new search to refresh them or continue after expiry.\n\n### Return:\n- Search result data, including:\n    - results: List of profiles with fields such as:\n        - pk, id: User identifiers\n        - username, full_name: Username and full name\n        - profile_pic_url: Profile picture URL\n        - is_verified: Whether the profile is verified\n        - follower_count: Follower count, when available\n        - biography: Profile bio\n        - text_post_app_is_private: Whether the account is private\n    - has_more: Whether another page is available\n    - next_cursor: Cursor for the next page, or null on the last page",
        docsUrl:
            "https://api.tikhub.io/#/Threads-Web-API/search_profiles_v2_api_v1_threads_web_search_profiles_v2_get",
        categories: ["threads"],
    },
    request: { method: "GET", path: "/api/v1/threads/web/search_profiles_v2" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.004 },
        },
    },
});
