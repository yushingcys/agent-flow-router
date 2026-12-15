// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/reddit/subreddit/search inputs. */
export const zQuery = z.object({
    subreddit: z.string().describe(
        "Subreddit name (e.g. 'Fitness', not 'r/Fitness' or a full URL)",
    ),
    query: z.string().describe("Search query to find matching content")
        .optional(),
    sort: z.enum(["relevance", "hot", "top", "new", "comments"]).describe(
        "Sort order. For posts/media: relevance, hot, top, new, comments. For comments: relevance, top, new",
    ).optional(),
    timeframe: z.enum(["all", "year", "month", "week", "day", "hour"]).describe(
        "Timeframe to filter results",
    ).optional(),
    cursor: z.string().describe(
        "Cursor to get more results. Get 'cursor' from previous response.",
    ).optional(),
});
