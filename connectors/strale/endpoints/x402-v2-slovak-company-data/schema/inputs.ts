import { z } from "zod";

/** Strale `slovak-company-data` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    ico: z.string().describe(
        "Slovak IČO (8-digit identifier, zero-padded if shorter)",
    ),
});
