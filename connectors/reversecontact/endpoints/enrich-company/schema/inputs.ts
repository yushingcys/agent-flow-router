import { z } from "zod";

/** POST /v2/enrich/companies body (spec `EnrichCompanyBody`). The deprecated
 *  and ignored `fullProfile` is not carried. */
export const zEnrichCompanyBody = z.object({
    domain: z.string().min(1).describe(
        "Company domain to resolve, e.g. acme.com.",
    ),
}).strict();
