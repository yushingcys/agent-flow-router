import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /identity-changes */
export default defineEndpoint({
    meta: {
        displayName: "List Merged and Changed IDs",
        summary:
            "Poll the log of merged, split and re-identified podcast, episode " +
            "and people records.",
        description:
            "Keep stored ids in sync: merges, splits, and changes to Apple, " +
            "Spotify and guid values, in the order they were saved.",
        categories: ["podcasts"],
        notes: [
            "Store `next_cursor` and pass it as `cursor`. While `has_more` is " +
            "true, call again at once.",
        ],
    },
    request: { method: "GET", path: "/identity-changes" },
    input: { schema: { queryParams: zQueryParams } },
});
