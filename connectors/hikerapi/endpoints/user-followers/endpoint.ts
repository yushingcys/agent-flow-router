import { defineEndpoint } from "@shared/core";
import { zUserFollowersQueryParams } from "./schema/inputs.ts";

/** GET /g2/user/followers — fetch one page of an Instagram user's followers. */
export default defineEndpoint({
    meta: {
        displayName: "Get User Followers",
        summary:
            "Fetch a paginated list of an Instagram user's followers by numeric user_id.",
        description:
            "Retrieve one page of follower accounts for an Instagram user via " +
            "HikerAPI's recommended g2 GraphQL endpoint. Returns `response.users` " +
            "alongside an opaque `next_page_id` cursor for subsequent pages.",
        docsUrl: "https://hikerapi.com/docs",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/g2/user/followers" },
    input: { schema: { queryParams: zUserFollowersQueryParams } },
});
