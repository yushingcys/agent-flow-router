import { z } from "zod";

/** POST /v2/enrich/persons body (spec `EnrichPersonBody`). The deprecated and
 *  ignored `fullProfile` is not carried. */
export const zEnrichPersonBody = z.object({
    email: z.string().email().describe("Work or personal email address.")
        .optional(),
    firstName: z.string().min(1).describe("First name.").optional(),
    lastName: z.string().min(1).describe("Last name.").optional(),
    companyDomain: z.string().min(1).describe("Company domain, e.g. acme.com.")
        .optional(),
    companyName: z.string().min(1).describe(
        "Company name, when the domain is not known.",
    ).optional(),
}).strict();
