// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName:
            "TikHub Instagram V1: 搜索用户/话题/地点/Search users/hashtags/places",
        summary: "搜索用户/话题/地点/Search users/hashtags/places",
        description:
            "### Purpose:\n- Search users, hashtags or places on Instagram\n### Parameters:\n- query: Search keyword\n- select: Filter type (optional)\n  - `users`: Only return users\n  - `hashtags`: Only return hashtags\n  - `places`: Only return places\n  - omit: Return all types\n### Return:\n- `users`: Users list\n- `hashtags`: Hashtags list\n- `places`: Places list",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V1-API/fetch_search_api_v1_instagram_v1_fetch_search_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v1/fetch_search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.001 },
        },
    },
});
