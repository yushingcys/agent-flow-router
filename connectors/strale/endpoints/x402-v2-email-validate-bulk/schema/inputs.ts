import { z } from "zod";

/** Strale `email-validate-bulk` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    email_addresses: z.array(z.string()).describe("Alias for 'emails'")
        .optional(),
    emails: z.array(z.string()).describe(
        "Array of email addresses to validate (max 100, deduplicated)",
    ).optional(),
    text: z.string().describe(
        "Newline- or comma-separated string of email addresses (alias for 'emails')",
    ).optional(),
});
