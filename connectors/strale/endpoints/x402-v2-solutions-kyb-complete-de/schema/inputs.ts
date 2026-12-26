import { z } from "zod";

/** Strale `kyb-complete-de` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().describe(
        "German company name or registration number",
    ),
    contact_email: z.string().describe("Contact email for validation")
        .optional(),
    contact_name: z.string().describe(
        "Name of contact person for PEP screening",
    ).optional(),
    domain: z.string().describe("Company website domain (e.g., example.com)")
        .optional(),
    vat_number: z.string().describe(
        "EU VAT number with country prefix (e.g. DE811128135). Auto-derived from registry data when possible.",
    ).optional(),
});
