import { z } from "zod";

/** `POST /person/identify` request body (`x-api-version: 2025-11-01`). */
export const zPersonIdentifyBody = z.strictObject({
    emails: z.array(z.string().min(1)).min(1).max(25).describe(
        "Email addresses (business or personal) to resolve (1-25). Provide exactly one identifier list.",
    ).optional(),
    business_emails: z.array(z.string().min(1)).min(1).max(25).describe(
        "Business email addresses to resolve (1-25). Provide exactly one identifier list.",
    ).optional(),
    professional_network_profile_urls: z.array(z.string().min(1)).min(1).max(25)
        .describe(
            "LinkedIn / professional profile URLs to resolve (1-25). Provide exactly one identifier list.",
        ).optional(),
    research_profile_urls: z.array(z.string().min(1)).min(1).max(25).describe(
        "Academic or Google Scholar profile URLs to resolve (1-25). Provide exactly one identifier list.",
    ).optional(),
    social_platform_profile_urls: z.array(z.string().min(1)).min(1).max(25)
        .describe(
            "Social platform profile URLs to resolve (1-25). Provide exactly one identifier list.",
        ).optional(),
    dev_platform_profile_urls: z.array(z.string().min(1)).min(1).max(25)
        .describe(
            "Developer platform profile URLs (e.g. GitHub) to resolve (1-25). Provide exactly one identifier list.",
        ).optional(),
    crustdata_person_ids: z.array(z.number().int().positive()).min(1).max(25)
        .describe(
            "Crustdata numeric person IDs to normalize or verify (1-25; free). Provide exactly one identifier list.",
        ).optional(),
});
