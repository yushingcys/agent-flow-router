// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Reddit: Subreddit Posts",
        summary:
            "Fetches posts from a subreddit with sorting and filtering options.",
        description:
            "Fetches posts from a subreddit with sorting and filtering options. Each post includes title, author, link_flair_text when Reddit exposes it, selftext, score, ups, upvote_ratio, num_comments, created_utc, url, permalink, subreddit_subscribers, and is_video. Supports sort (best, hot, new, top, rising), timeframe filtering, pagination via the after token, and a trim parameter for lighter responses. Full results may include `url_overridden_by_dest`, `preview`, `is_gallery`, `gallery_data`, and `media_metadata`. `subreddit_subscribers` is null when unavailable.",
        docsUrl: "https://docs.scrapecreators.com/v1/reddit/subreddit",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/v1/reddit/subreddit" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
