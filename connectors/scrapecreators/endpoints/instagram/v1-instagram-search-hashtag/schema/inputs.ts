// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/instagram/search/hashtag inputs. */
export const zQuery = z.object({
    hashtag: z.string().describe(
        "The hashtag to search for. Include or omit the #.",
    ),
    date_posted: z.enum([
        "last-hour",
        "last-day",
        "last-week",
        "last-month",
        "last-year",
    ]).describe(
        "Only return Google-indexed posts found in this relative window.",
    ).optional(),
    media_type: z.enum(["all", "reels"]).describe(
        "Use all to search public posts and reels, or reels to only return reels. Defaults to all.",
    ).optional(),
    cursor: z.string().describe(
        "The cursor returned by the previous response. It is the next Google results page number and cannot exceed 11; cursor 12 or greater returns a 400 response.",
    ).optional(),
});
