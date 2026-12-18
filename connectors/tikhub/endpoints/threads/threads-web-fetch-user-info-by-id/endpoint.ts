// GENERATED from https://api.tikhub.io/openapi.json and published catalog pricing.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Threads Web: Get user info by ID",
        summary: "Get user info by ID",
        description:
            "### Purpose:\n- Get Threads user information by user ID\n- Price: 0.002$ / time\n### Parameters:\n- user_id: User ID, for example: 67027868801, can be obtained from user profile API or post data\n### Return:\n- User information data, including:\n    - pk: User ID\n    - username: Username\n    - full_name: Full name\n    - biography: Biography\n    - profile_pic_url: Profile picture URL\n    - follower_count: Follower count\n    - is_verified: Is verified\n    - bio_links: External links in the biography\n    - etc...",
        docsUrl:
            "https://api.tikhub.io/#/Threads-Web-API/fetch_user_info_by_id_api_v1_threads_web_fetch_user_info_by_id_get",
        categories: ["threads"],
    },
    request: {
        method: "GET",
        path: "/api/v1/threads/web/fetch_user_info_by_id",
    },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.002 },
        },
    },
});
