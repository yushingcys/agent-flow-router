import { z } from "zod";

/** Strale `email-auth-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    dkim_selector: z.string().describe(
        "Optional exact DKIM selector to probe (otherwise common selectors are tried)",
    ).optional(),
    domain: z.string().describe("Domain to check (e.g. example.com)")
        .optional(),
    email: z.string().describe(
        "Alias - a full email address; its domain is checked",
    ).optional(),
    task: z.string().describe("Free-text alias - domain or email address")
        .optional(),
});
