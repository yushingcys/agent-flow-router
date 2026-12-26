// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/linkedin/search/jobs inputs. */
export const zQuery = z.object({
    query: z.string().describe("Job search keyword or phrase."),
    location: z.string().describe(
        "City, region or country. Omit to use LinkedIn’s default location.",
    ).optional(),
    date_posted: z.enum(["last-24-hours", "last-week"]).describe(
        "Jobs posted in the last 24 hours or week. Omit for any time.",
    ).optional(),
    company_id: z.string().describe(
        "Numeric LinkedIn company ID, not a company name or URL.",
    ).optional(),
    cursor: z.string().describe(
        "Next offset returned by the previous response. Keep the same search and filters; maximum 990.",
    ).optional(),
});
