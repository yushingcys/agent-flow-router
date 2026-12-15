// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/reddit/search inputs. */
export const zQuery = z.object({
    query: z.string().describe("Search query"),
    filter: z.enum(["posts", "comments"]).describe("Search posts or comments")
        .optional(),
    sort: z.enum(["relevance", "new", "top", "comment_count"]).describe(
        "Sort by. Comment search supports relevance, new, and top; comment_count is for post search only.",
    ).optional(),
    timeframe: z.enum(["all", "day", "week", "month", "year"]).describe(
        "Post search timeframe",
    ).optional(),
    trim: z.boolean().describe(
        "Set to true for a trimmed down version of the response",
    ).optional(),
    after: z.string().describe("Used to paginate to next page").optional(),
});
