import { z } from "zod";

/** Strale `domain-contact-extract` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    domain: z.string().describe("Company domain (e.g. stripe.com)").optional(),
    site: z.string().describe("Alias for domain").optional(),
    url: z.string().describe(
        "Alias for domain - full URL, hostname is extracted",
    ).optional(),
    website: z.string().describe("Alias for domain").optional(),
});
