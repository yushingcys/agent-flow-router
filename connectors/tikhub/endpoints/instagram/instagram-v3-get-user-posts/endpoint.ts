// GENERATED from https://api.tikhub.io/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "TikHub Instagram V3: Get user posts",
        summary: "Get user posts",
        description:
            "### Purpose:\n- Get user's post list with forward/backward pagination\n\n### Parameters:\n- **username**: Username string (e.g. `99brasil`), **NOT numeric user_id**\n- **first**: Posts per page for forward pagination (default 12, max 50)\n- **after**: Forward pagination cursor, from previous response `page_info.end_cursor`\n- **before**: Backward pagination cursor, from previous response `page_info.start_cursor`\n- **last**: Posts per page for backward pagination, use with `before`\n- **count**: Number of posts for first request (default 12)\n\n### Pagination:\n- **Forward**: Use `first` + `after`\n- **Backward**: Use `last` + `before`",
        docsUrl:
            "https://api.tikhub.io/#/Instagram-V3-API/get_user_posts_api_v1_instagram_v3_get_user_posts_get",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/api/v1/instagram/v3/get_user_posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.008 },
        },
    },
});
