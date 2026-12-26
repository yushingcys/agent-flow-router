import { z } from "zod";

/** Strale `invoice-verify-no` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    bic: z.string().describe("BIC/SWIFT code from the invoice").optional(),
    iban: z.string().describe("IBAN from the invoice payment details")
        .optional(),
    invoice_data: z.record(z.string(), z.unknown()).describe(
        "Structured invoice data for validation",
    ).optional(),
    org_number: z.string().describe("Norwegian org number (9 digits)"),
    sender_domain: z.string().describe("Domain of the invoice sender")
        .optional(),
    sender_email: z.string().describe("Email address of the invoice sender")
        .optional(),
    sender_url: z.string().describe("URL from the invoice for redirect tracing")
        .optional(),
    vat_number: z.string().describe("VAT number from the invoice").optional(),
});
