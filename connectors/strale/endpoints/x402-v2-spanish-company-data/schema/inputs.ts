import { z } from "zod";

/** Strale `spanish-company-data` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    cif: z.string().describe("Alias for nif").optional(),
    company_name: z.string().describe(
        "Spanish company name (scored match - ambiguous names are refused, never guessed)",
    ).optional(),
    identifier: z.string().describe("Alias for nif").optional(),
    name: z.string().describe("Alias for company_name").optional(),
    nif: z.string().describe(
        "Spanish CIF/NIF (letter + 7 digits + check char, e.g. A28015865); ES-prefixed VAT accepted",
    ).optional(),
    query: z.string().describe("Free-text alias - CIF/NIF or company name")
        .optional(),
    task: z.string().describe("Free-text alias - CIF/NIF or company name")
        .optional(),
    vat_number: z.string().describe(
        "Alias for nif - ES-prefix VAT format accepted (ESA28015865)",
    ).optional(),
});
