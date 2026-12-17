import { defineEndpoint } from "@shared/core";
import { zUserByUsernameQueryParams } from "./schema/inputs.ts";

/** GET /v2/user/by/username — look up an Instagram user profile by username. */
export default defineEndpoint({
    meta: {
        displayName: "Get User by Username",
        summary:
            "Retrieve a public Instagram user profile (numeric pk/id, bio, bio links, counts) by username.",
        description:
            "Fetch the full Instagram user object for a handle via HikerAPI " +
            "v2, including numeric `pk`/`id` needed for follower, following, " +
            "and tagged-media graph queries, plus biography, external links, " +
            "follower/following counts, and verification status.",
        docsUrl: "https://hikerapi.com/docs",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v2/user/by/username" },
    input: { schema: { queryParams: zUserByUsernameQueryParams } },
});
