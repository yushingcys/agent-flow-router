// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/search/top inputs. */
export const zQuery = z.object({
    query: z.string().describe("Keyword to search for"),
    publish_time: z.enum([
        "yesterday",
        "this-week",
        "this-month",
        "last-3-months",
        "last-6-months",
        "all-time",
    ]).describe("Time Frame TikTok was posted").optional(),
    sort_by: z.enum(["relevance", "most-liked", "date-posted"]).describe(
        "Sort by",
    ).optional(),
    region: z.string().describe(
        "Note, this doesn't filter the tiktoks only in a specfic region, it puts the proxy there. Use it in case you want to scrape posts only available for some country. Use 2 letter country codes like US, GB, FR, etc",
    ).optional(),
    trim: z.boolean().describe("Set to true to get a trimmed response")
        .optional(),
    cursor: z.number().describe(
        "Cursor to get more videos. Get 'cursor' from previous response.",
    ).optional(),
});
