// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators TikTok: Search Users",
        summary:
            "Searches for TikTok users by keyword or name — useful for finding creators or accounts matching a query.",
        description:
            "Searches for TikTok users by keyword or name — useful for finding creators or accounts matching a query. Returns `users`, an array of objects each containing `user_info` (nickname, unique_id, signature/bio, follower_count, following_count, avatar) and associated `items`. Paginate with `cursor` from the previous response.",
        docsUrl: "https://docs.scrapecreators.com/v1/tiktok/search/users",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/v1/tiktok/search/users" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
