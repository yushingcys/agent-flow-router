import { z } from "zod";

/** `POST /person/contact/enrich` request body (`x-api-version: 2025-11-01`). */
export const zPersonContactEnrichBody = z.strictObject({
    professional_network_profile_urls: z.array(z.string().min(1)).min(1).max(25)
        .describe(
            "LinkedIn / professional profile URLs to enrich (1-25). Provide exactly one identifier list.",
        ).optional(),
    business_emails: z.array(z.string().min(1)).min(1).max(25).describe(
        "Business email addresses for reverse contact lookup (1-25). Provide exactly one identifier list.",
    ).optional(),
    crustdata_person_ids: z.array(z.number().int().positive()).min(1).max(25)
        .describe(
            "Crustdata numeric person IDs to enrich (1-25). Provide exactly one identifier list.",
        ).optional(),
    fields: z.array(z.string().min(1)).describe(
        "Contact field groups to return (e.g. `['contact.business_emails', " +
            "'contact.personal_emails', 'contact.phone_numbers']` or `['contact']`). " +
            "Omitting fetches all three contact types.",
    ).optional(),
    verified: z.boolean().describe(
        "Verify business email deliverability (+0.5 credits per matched person).",
    ).optional(),
});
