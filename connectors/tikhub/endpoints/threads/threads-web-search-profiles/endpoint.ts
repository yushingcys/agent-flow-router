// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Threads Web: Search profiles",
        summary: "Search profiles",
        description:
            "### Purpose:\n- Search Threads user profiles\n- Price: 0.002$ / time\n### Parameters:\n- query: Search query, for example: mark\n### Return:\n- Search result data, including:\n    - users: User list\n    - Each user contains:\n        - pk: User ID\n        - username: Username\n        - full_name: Full name\n        - profile_pic_url: Profile picture URL\n        - is_verified: Is verified\n        - follower_count: Follower count\n        - etc...",
        docsUrl:
            "https://api.tikhub.io/#/Threads-Web-API/search_profiles_api_v1_threads_web_search_profiles_get",
        categories: ["threads"],
    },
    request: { method: "GET", path: "/api/v1/threads/web/search_profiles" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
