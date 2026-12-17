import { defineEndpoint } from "@shared/core";
import { zMediaCommentsQueryParams } from "./schema/inputs.ts";

/** GET /v2/media/comments — fetch one page of comments on an Instagram post. */
export default defineEndpoint({
    meta: {
        displayName: "Get Media Comments",
        summary:
            "Fetch paginated comments (~15 per page) on an Instagram post or reel by media ID.",
        description:
            "Retrieve comments on an Instagram post via HikerAPI's recommended " +
            "v2 endpoint. Returns commenters, comment text, timestamps, and " +
            "reply counts in `response.comments` with `next_page_id` for " +
            "pagination — high-signal evidence of active personal relationships.",
        docsUrl: "https://hikerapi.com/docs",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v2/media/comments" },
    input: { schema: { queryParams: zMediaCommentsQueryParams } },
});
