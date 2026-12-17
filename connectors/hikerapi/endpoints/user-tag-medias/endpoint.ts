import { defineEndpoint } from "@shared/core";
import { zUserTagMediasQueryParams } from "./schema/inputs.ts";

/** GET /v2/user/tag/medias — fetch posts where an Instagram user is tagged. */
export default defineEndpoint({
    meta: {
        displayName: "Get User Tagged Posts",
        summary:
            "Fetch paginated Instagram posts and reels in which a user is tagged.",
        description:
            "Retrieve media where a target Instagram account is tagged — one " +
            "of the strongest public signals of real-world friends, co-founders, " +
            "and close collaborators. Returns a `PageResponse` (`response` + " +
            "`next_page_id`).",
        docsUrl: "https://hikerapi.com/docs",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v2/user/tag/medias" },
    input: {
        schema: {
            queryParams: zUserTagMediasQueryParams.required({ user_id: true }),
        },
    },
});
