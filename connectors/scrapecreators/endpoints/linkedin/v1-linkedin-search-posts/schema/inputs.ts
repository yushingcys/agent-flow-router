// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/linkedin/search/posts inputs. */
export const zQuery = z.object({
    query: z.string().describe(
        "Keyword or phrase to search for in public LinkedIn posts",
    ),
    date_posted: z.enum([
        "last-hour",
        "last-day",
        "last-week",
        "last-month",
        "last-year",
    ]).describe("Date posted filter based on Google-indexed results")
        .optional(),
    cursor: z.string().describe(
        "The cursor returned from the previous response. The maximum cursor is 11; cursor 12 or greater returns a 400 response.",
    ).optional(),
});
