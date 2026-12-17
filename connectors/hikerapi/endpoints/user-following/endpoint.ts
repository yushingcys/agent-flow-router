import { defineEndpoint } from "@shared/core";
import { zUserFollowingQueryParams } from "./schema/inputs.ts";

/** GET /g2/user/following — fetch one page of accounts an Instagram user follows. */
export default defineEndpoint({
    meta: {
        displayName: "Get User Following",
        summary:
            "Fetch a paginated list of accounts an Instagram user follows by numeric user_id.",
        description:
            "Retrieve one page of accounts followed by an Instagram user via " +
            "HikerAPI's recommended g2 GraphQL endpoint. Useful for mapping " +
            "mutual follows and close-tie connections; pass `next_page_id` as " +
            "`page_id` to paginate.",
        docsUrl: "https://hikerapi.com/docs",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/g2/user/following" },
    input: { schema: { queryParams: zUserFollowingQueryParams } },
});
