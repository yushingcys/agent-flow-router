// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Reddit: Post",
        summary:
            "Retrieves public Reddit post details by URL without fetching or returning comments.",
        description:
            "Retrieves public Reddit post details by URL without fetching or returning comments. Returns the text post body in selftext when present, plus the title, author, subreddit, score, upvote ratio, comment count, timestamps, permalink, and post flags. Accepts canonical Reddit post URLs and Reddit mobile share URLs. `subreddit_subscribers` is the total subscriber count for the post’s subreddit, or null when unavailable.",
        docsUrl: "https://docs.scrapecreators.com/v1/reddit/post",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/v1/reddit/post" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
