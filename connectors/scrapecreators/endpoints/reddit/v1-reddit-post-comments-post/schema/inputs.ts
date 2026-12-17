// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** POST /v1/reddit/post/comments inputs. */
export const zBody = z.object({
    url: z.string().describe("Reddit post URL"),
    sort: z.enum(["confidence", "top", "new", "old", "controversial", "qa"])
        .describe(
            "Comment sort for the first page: confidence (Best), top, new, old, controversial, or qa (Q&A). Use confidence, not best, for Best. Best is the recommended starting point for collecting more comments; browser checks found substantially more top-level comments with Best and Top than with the defaul...",
        ).optional(),
    trim: z.boolean().describe(
        "Set to true for a trimmed down version of the response",
    ).optional(),
    cursor: z.string().describe(
        "One opaque cursor returned by the previous response to get more comments or replies. Do not combine multiple cursors.",
    ).optional(),
});
