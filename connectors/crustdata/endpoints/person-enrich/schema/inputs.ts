import { z } from "zod";

/** `POST /person/enrich` request body (`x-api-version: 2025-11-01`). */
export const zPersonEnrichBody = z.strictObject({
    professional_network_profile_urls: z.array(z.string().min(1)).min(1).max(25)
        .optional().describe(
            "LinkedIn profile URLs to enrich, e.g. `['https://www.linkedin.com/in/example']`. Provide exactly one identifier list.",
        ),
    crustdata_person_ids: z.array(z.number().int().positive()).min(1).max(25)
        .optional().describe(
            "Crustdata numeric person IDs to enrich. Provide exactly one identifier list.",
        ),
    fields: z.array(z.string().min(1)).optional().describe(
        "Optional list of field groups to return (e.g. `['basic_profile', 'experience', 'education']`). Premium fields (`contact.business_emails`, `contact.phone_numbers`, etc.) add credits.",
    ),
});
