import { z } from "zod";

/** Strale `contact-verify` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    address: z.string().describe("Postal address to verify (optional)")
        .optional(),
    email: z.string().describe("Email address to verify"),
    phone_number: z.string().describe("Phone number to verify (optional)")
        .optional(),
});
