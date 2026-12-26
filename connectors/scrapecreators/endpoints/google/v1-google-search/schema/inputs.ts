// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/google/search inputs. */
export const zQuery = z.object({
    query: z.string().describe("Search query"),
    region: z.string().describe(
        "2 letter country code, ie US, UK, CA, etc This will show results from that country",
    ).optional(),
    date_posted: z.enum([
        "last-hour",
        "last-day",
        "last-week",
        "last-month",
        "last-year",
    ]).describe("Date posted").optional(),
    page: z.number().describe(
        "Page number to retrieve. Must be between 1 and 11; page 12 or greater returns a 400 response.",
    ).optional(),
});
