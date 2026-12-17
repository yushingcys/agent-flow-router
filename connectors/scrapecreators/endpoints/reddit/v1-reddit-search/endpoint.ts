// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Reddit: Search",
        summary:
            "Searches across all of Reddit for posts or comments matching a query.",
        description:
            "Searches across all of Reddit for posts or comments matching a query. Set filter to posts (the default) or comments. Post results include title, author, selftext, subreddit, score, ups, num_comments, created_utc, url, permalink, and is_video. Comment results include the matching body, author, votes, timestamps, comment URL, parent relationship, and post/subreddit context. Comment searches support relevance, new, and top sorting. Timeframe filtering applies to post searches. Pagination uses the after token, and trim returns a lighter response. upvote_ratio is null in post search results. To get upvote_ratio, pass the post URL to /v1/reddit/post; the ratio is returned at the top level. Post results keep the Reddit permalink in `url`. Full post results may include `url_overridden_by_dest`, `preview`, `is_gallery`, `gallery_data`, and `media_metadata`. `subreddit_subscribers` is null when unavailable.",
        docsUrl: "https://docs.scrapecreators.com/v1/reddit/search",
        categories: ["reddit"],
    },
    request: { method: "GET", path: "/v1/reddit/search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
