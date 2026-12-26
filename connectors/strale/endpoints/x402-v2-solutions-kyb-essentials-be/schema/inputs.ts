import { z } from "zod";

/** Strale `kyb-essentials-be` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    enterprise_number: z.string().describe("Belgian enterprise number"),
    vat_number: z.string().describe(
        "EU VAT number with country prefix (e.g. ATU14189108). Optional - used for VIES validation when the registry lookup does not return one (e.g. AT, SK); auto-derived from registry data where possible.",
    ).optional(),
});
