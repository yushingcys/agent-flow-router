// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/instagram/search/hashtag inputs. */
export const zQuery = z.object({
    hashtag: z.string().describe(
        "The hashtag to search for. Include or omit the #.",
    ),
    language: z.string().describe(
        "Supported two-letter language code, like es for Spanish, en for English, or fr for French. Case-insensitive. Filters by the language of the indexed page, not the post's spoken audio. Omit to search across languages.",
    ).optional(),
    region: z.string().describe(
        "Two-letter country code, like MX for Mexico. Case-insensitive and defaults to US. Favors results for that country without restricting results to it.",
    ).optional(),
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
        "The cursor returned by the previous response. Keep the same hashtag and filters. It is the next Google results page number and cannot exceed 11; cursor 12 or greater returns a 400 response.",
    ).optional(),
});
