import { defineEndpoint } from "@shared/core";
import { zMediaLikersQueryParams } from "./schema/inputs.ts";

/** GET /v3/media/likers — fetch ranked likers on an Instagram post. */
export default defineEndpoint({
    meta: {
        displayName: "Get Media Likers",
        summary:
            "Fetch ranked likers (up to ~200 accounts) on an Instagram post or reel by media ID.",
        description:
            "Retrieve the ranked list of Instagram accounts that liked a " +
            "media item (`users` array and `user_count`). Useful for spotting " +
            "recurring close ties across a target's posts.",
        docsUrl: "https://hikerapi.com/docs",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v3/media/likers" },
    input: { schema: { queryParams: zMediaLikersQueryParams } },
});
