import { z } from "zod";

/**
 * GET /v4/person/enrich query parameters (faithful Nymeria API v4 mirror).
 *
 * Identifier rule: provide at least one of `profile`, `linkedin_id`, or
 * `email`. Passing multiple identifiers improves match rate; Nymeria returns
 * the first matching person (or 404 at zero credit cost if none is found or
 * required contact fields are missing).
 */
export const zNymeriaPersonEnrichQueryParams = z.object({
    profile: z.string().min(1).optional().describe(
        "Social or LinkedIn profile URL (with or without https://), e.g. linkedin.com/in/username.",
    ),
    linkedin_id: z.string().min(1).optional().describe(
        "Numeric LinkedIn profile ID, if known.",
    ),
    email: z.string().min(1).optional().describe(
        "Any work or personal email address belonging to the person.",
    ),
    require: z.string().min(1).optional().describe(
        "Comma-separated contact fields the match must have (email, phone, personal-email, professional-email). Missing any counts as 404 (0 credits).",
    ),
    filter: z.string().min(1).optional().describe(
        "Comma-separated fields to exclude from output (phone, email, personal-email, professional-email, educational-email, disposable-email).",
    ),
}).strict().describe(
    "Provide at least one of profile, linkedin_id, or email. Nymeria answers 400 otherwise.",
);
