// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** POST /v1/facebook/adLibrary/company/ads inputs. */
export const zBody = z.object({
    pageId: z.string().describe(
        "The intended company's Facebook Page ID. Use pageId for accurate Page selection instead of relying on the companyName lookup. You can get it from Search for Companies; verify that the result is the company you want. Provide pageId or companyName.",
    ).optional(),
    companyName: z.string().describe(
        "Company name for a convenience lookup. We look up the Page for you, but the match may not be the company you intended and can lead to inaccurate results. Use pageId to target the correct company. Provide companyName or pageId.",
    ).optional(),
    country: z.string().describe(
        "This can only be one country. It has to be the 2 letter code for the country. It defaults to ALL.",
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
        "Media type of the ad. Defaults to ALL. Meme refers to ads with image and text. Not sure why they call it meme.",
    ).optional(),
    language: z.string().describe(
        "Language to filter ads on. Needs to be 2 letter language code, ie EN, ES, FR, etc",
    ).optional(),
    sort_by: z.enum(["total_impressions", "relevancy_monthly_grouped"])
        .describe(
            "Sort by impressions (high to low), or Most Recent (relevancy_monthly_grouped). Defaults to impressions.",
        ).optional(),
    start_date: z.string().describe(
        "Start date to search for. Format: YYYY-MM-DD",
    ).optional(),
    end_date: z.string().describe("End date to search for. Format: YYYY-MM-DD")
        .optional(),
    trim: z.boolean().describe(
        "Set to true for a trimmed down version of the response",
    ).optional(),
    cursor: z.string().describe("Cursor to paginate through results")
        .optional(),
});
