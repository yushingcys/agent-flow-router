// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** POST /v1/facebook/adLibrary/search/ads inputs. */
export const zBody = z.object({
    query: z.string().describe("Keyword to search for"),
    sort_by: z.enum(["total_impressions", "relevancy_monthly_grouped"])
        .describe(
            "Sort by impressions (high to low), or Most Recent (relevancy_monthly_grouped). Defaults to impressions.",
        ).optional(),
    search_type: z.enum(["keyword_unordered", "keyword_exact_phrase"]).describe(
        "If you want to search by exact phrase or not",
    ).optional(),
    ad_type: z.enum(["all", "political_and_issue_ads"]).describe(
        "Search for all ads or only political and issue ads",
    ).optional(),
    country: z.string().describe(
        "This can only be one country. It has to be the 2 letter code for the country. It defaults to ALL.",
    ).optional(),
    language: z.string().describe(
        "Language to filter ads on. Needs to be a 2 letter language code, such as EN, ES, or FR.",
    ).optional(),
    status: z.enum(["ALL", "ACTIVE", "INACTIVE"]).describe(
        "Status of the ad. Defaults to ACTIVE.",
    ).optional(),
    media_type: z.enum([
        "ALL",
        "IMAGE",
        "VIDEO",
        "MEME",
        "IMAGE_AND_MEME",
        "NONE",
    ]).describe(
        "Media type of the ad. Defaults to ALL. Meme just means the ad has text and an image. No clue why they call it meme.",
    ).optional(),
    start_date: z.string().describe(
        "Impressions start date. Needs to be in YYYY-MM-DD format.",
    ).optional(),
    end_date: z.string().describe(
        "Impressions end date. Needs to be in YYYY-MM-DD format.",
    ).optional(),
    trim: z.boolean().describe(
        "Set to true for a trimmed down version of the response",
    ).optional(),
    cursor: z.string().describe("Cursor to paginate through results")
        .optional(),
});
