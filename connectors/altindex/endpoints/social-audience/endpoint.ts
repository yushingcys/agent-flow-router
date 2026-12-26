import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /social/audience */
export default defineEndpoint({
    meta: {
        displayName: "Track Follower Counts",
        summary:
            "Track a company's follower counts on one of ten social platforms.",
        description:
            "Daily audience size of the company's own account. Facebook reports " +
            "fans and people talking about it, TikTok adds likes.",
        categories: ["equities"],
        notes: [
            "LinkedIn is collected monthly. Reddit needs a company subreddit, " +
            "which few companies have.",
        ],
    },
    request: { method: "GET", path: "/social/audience" },
    input: { schema: { queryParams: zQueryParams } },
});
