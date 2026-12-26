// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/linkedin/ads/search inputs. */
export const zQuery = z.object({
    company: z.string().describe(
        "The company name to search for. 'Microsoft' for example",
    ).optional(),
    keyword: z.string().describe("The keyword to search for").optional(),
    companyId: z.string().describe("The company id to search for").optional(),
    countries: z.string().describe(
        "Comma separated list of countries. Example: US,CA,MX",
    ).optional(),
    startDate: z.string().describe(
        "Start date in YYYY-MM-DD format. Must be used with endDate and cannot be earlier than the date one year ago.",
    ).optional(),
    endDate: z.string().describe(
        "End date in YYYY-MM-DD format. Must be used with startDate and cannot be today or a future date.",
    ).optional(),
    paginationToken: z.string().describe(
        "Pagination token to paginate through results",
    ).optional(),
});
