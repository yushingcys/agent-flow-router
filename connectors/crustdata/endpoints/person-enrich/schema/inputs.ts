import { z } from "zod";

/** `GET /screener/person/enrich` query parameters (docs.crustdata.com). */
export const zPersonEnrichQueryParams = z.strictObject({
    linkedin_profile_url: z.string().min(1).optional().describe(
        "Comma-separated LinkedIn profile URLs to enrich, e.g. 'https://www.linkedin.com/in/example/'.",
    ),
    business_email: z.string().min(1).optional().describe(
        "Comma-separated work email addresses to enrich.",
    ),
    fields: z.string().min(1).optional().describe(
        "Comma-separated subset of fields to return.",
    ),
    enrich_realtime: z.boolean().optional().describe(
        "When true, fetch live real-time profile data instead of cached DB records (5 credits/profile instead of 1).",
    ),
});
