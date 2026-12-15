// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/search/keyword inputs. */
export const zQuery = z.object({
    query: z.string().describe("Keyword to search for"),
    date_posted: z.enum([
        "yesterday",
        "this-week",
        "this-month",
        "last-3-months",
        "last-6-months",
        "all-time",
    ]).describe("Time Frame").optional(),
    sort_by: z.enum(["relevance", "most-liked", "date-posted"]).describe(
        "Sort by",
    ).optional(),
    region: z.string().describe(
        "Note, this doesn't filter the tiktoks only in a specfic region, it puts the proxy there. Use it in case you want to scrape posts only available for some country. Use 2 letter country codes like US, GB, FR, etc",
    ).optional(),
    trim: z.boolean().describe("Set to true to get a trimmed response")
        .optional(),
    cursor: z.string().describe(
        "Pass the cursor from the previous response unchanged with the same query, region, and filters. It can be a string or a legacy number. Omit it on the first page and stop when it is null.",
    ).optional(),
});
