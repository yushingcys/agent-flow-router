// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v2/instagram/reels/search inputs. */
export const zQuery = z.object({
    query: z.string().describe("The keyword to search for"),
    date_posted: z.enum(["last-week", "last-month", "last-year"]).describe(
        "Google-indexed date window. Recent hour/day filters are not supported because Google does not index Instagram reels reliably enough in those windows.",
    ).optional(),
    page: z.number().describe(
        "The page number to return. Must be between 1 and 11; page 12 or greater returns a 400 response.",
    ).optional(),
});
