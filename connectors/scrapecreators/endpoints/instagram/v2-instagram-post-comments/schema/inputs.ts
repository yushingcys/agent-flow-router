// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v2/instagram/post/comments inputs. */
export const zQuery = z.object({
    url: z.string().describe(
        "The URL of the post or reel to get comments from",
    ),
    include_replies: z.boolean().describe(
        "Set to true to include replies for every returned comment. Costs 15 credits when comments are returned, even if no replies are found; successful pages with no comments cost 0 credits. This is much slower and may time out at 29 seconds.",
    ).optional(),
    cursor: z.string().describe(
        "The cursor to get more comments. Get 'cursor' from previous response.",
    ).optional(),
});
