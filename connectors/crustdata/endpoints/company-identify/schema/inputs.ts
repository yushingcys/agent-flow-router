import { z } from "zod";

/** `POST /company/identify` request body (`x-api-version: 2025-11-01`). */
export const zCompanyIdentifyBody = z.strictObject({
    domains: z.array(z.string().min(1)).min(1).max(25).describe(
        "Company website domains to resolve (1-25), e.g. `['retool.com']`. Provide exactly one identifier list.",
    ).optional(),
    names: z.array(z.string().min(1)).min(1).max(25).describe(
        "Company names to resolve (1-25), e.g. `['Stripe']`. Provide exactly one identifier list.",
    ).optional(),
    professional_network_profile_urls: z.array(z.string().min(1)).min(1).max(25)
        .describe(
            "Company LinkedIn profile URLs to resolve (1-25). Provide exactly one identifier list.",
        ).optional(),
    crustdata_company_ids: z.array(z.number().int().positive()).min(1).max(25)
        .describe(
            "Crustdata numeric company IDs to resolve (1-25). Provide exactly one identifier list.",
        ).optional(),
    exact_match: z.boolean().describe(
        "Require exact string/domain match instead of fuzzy ranking.",
    ).optional(),
});
