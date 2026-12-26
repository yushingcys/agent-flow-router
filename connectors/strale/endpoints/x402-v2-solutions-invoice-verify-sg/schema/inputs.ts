import { z } from "zod";

/** Strale `invoice-verify-sg` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    bic: z.string().describe("BIC/SWIFT code from the invoice").optional(),
    company_name: z.string().describe("Singapore company name or UEN"),
    contact_email: z.string().describe("Contact email for validation")
        .optional(),
    contact_name: z.string().describe(
        "Name of contact person for PEP screening",
    ).optional(),
    domain: z.string().describe("Company website domain (e.g., example.com)")
        .optional(),
    iban: z.string().describe("IBAN from the invoice payment details")
        .optional(),
    invoice_data: z.record(z.string(), z.unknown()).describe(
        "Structured invoice data for validation",
    ).optional(),
    invoice_number: z.string().describe("Invoice number").optional(),
    sender_domain: z.string().describe("Domain of the invoice sender")
        .optional(),
    sender_email: z.string().describe("Email address of the invoice sender")
        .optional(),
    sender_url: z.string().describe("URL from the invoice for redirect tracing")
        .optional(),
    vat_number: z.string().describe("VAT number from the invoice").optional(),
});
