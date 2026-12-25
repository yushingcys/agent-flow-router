import { z } from "zod";

/** Strale `japanese-company-data` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company_name: z.string().min(2).max(150).describe(
        "Registered Japanese or English company name. It resolves only when it matches one open, current company's full registered name; otherwise provide the corporate number.",
    ).optional(),
    corporate_number: z.string().min(2).describe(
        "13-digit corporate number with valid NTA check digit, or registered company name",
    ).optional(),
    task: z.string().min(2).describe(
        "Corporate number or literal registered company name; natural-language requests are not resolved.",
    ).optional(),
});
