import { z } from "zod";

/** Strale `kyb-essentials-fi` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    business_id: z.string().describe("Finnish business ID"),
    vat_number: z.string().describe(
        "EU VAT number with country prefix (e.g. ATU14189108). Optional - used for VIES validation when the registry lookup does not return one (e.g. AT, SK); auto-derived from registry data where possible.",
    ).optional(),
});
