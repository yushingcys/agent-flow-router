import { z } from "zod";

/** `POST /company/enrich` request body (`x-api-version: 2025-11-01`). */
export const zCompanyEnrichBody = z.strictObject({
    domains: z.array(z.string().min(1)).min(1).max(25).optional().describe(
        "Company website domains to enrich, e.g. `['notion.so']`. Provide exactly one identifier list.",
    ),
    names: z.array(z.string().min(1)).min(1).max(25).optional().describe(
        "Company names to enrich, e.g. `['Stripe', 'Figma']`. Provide exactly one identifier list.",
    ),
    professional_network_profile_urls: z.array(z.string().min(1)).min(1).max(25)
        .optional().describe(
            "LinkedIn company profile URLs to enrich. Provide exactly one identifier list.",
        ),
    crustdata_company_ids: z.array(z.number().int().positive()).min(1).max(25)
        .optional().describe(
            "Crustdata numeric company IDs to enrich. Provide exactly one identifier list.",
        ),
    fields: z.array(z.string().min(1)).optional().describe(
        "Optional list of field groups to return (e.g. `['basic_info', 'funding', 'headcount']`). Premium fields (`technographics`, `social_posts`) add credits.",
    ),
});
