// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v2/instagram/reels/search inputs. */
export const zQuery = z.object({
    query: z.string().describe(
        "Keyword or Google-style query. You can use AND, OR, double quotes for a phrase, and - to exclude a word. Google interprets these against indexed pages; they are not strict caption or audio filters.",
    ),
    language: z.string().describe(
        "Two-letter language code, like es for Spanish, en for English, or fr for French. Case-insensitive. Filters by the language of the indexed page, not the Reel's spoken audio. Omit to search across languages.",
    ).optional(),
    region: z.string().describe(
        "Two-letter country code, like MX for Mexico. Case-insensitive and defaults to US. Favors results for that country without restricting results to it.",
    ).optional(),
    date_posted: z.enum(["last-week", "last-month", "last-year"]).describe(
        "Google-indexed date window. Recent hour/day filters are not supported because Google does not index Instagram reels reliably enough in those windows.",
    ).optional(),
    start_date: z.string().describe(
        "First publication day (YYYY-MM-DD, inclusive UTC). Requires end_date. Do not combine with date_posted.",
    ).optional(),
    end_date: z.string().describe(
        "Last publication day (YYYY-MM-DD, inclusive UTC). Requires start_date. Do not combine with date_posted.",
    ).optional(),
    page: z.number().describe(
        "The page number to return. Must be between 1 and 11; page 12 or greater returns a 400 response.",
    ).optional(),
});
