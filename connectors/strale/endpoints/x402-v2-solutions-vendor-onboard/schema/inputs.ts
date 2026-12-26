import { z } from "zod";

/** Strale `vendor-onboard` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    address: z.string().describe("Vendor address (optional)").optional(),
    company_name: z.string().describe("Vendor company name"),
    iban: z.string().describe("Vendor bank IBAN (optional)").optional(),
    org_number: z.string().describe(
        "Vendor Swedish organization number (e.g. 556012-5790)",
    ),
    vat_number: z.string().describe("Vendor VAT number (optional)").optional(),
});
