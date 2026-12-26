import { z } from "zod";

/** GET /v1/api/lookup/companies/{companyNameOrSlug} path. */
export const zCompanyPath = z.object({
    companyNameOrSlug: z.string().min(1).describe(
        "Company slug, e.g. google (preferred), or name.",
    ),
}).strict();
