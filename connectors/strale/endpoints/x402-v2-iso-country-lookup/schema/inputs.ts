import { z } from "zod";

/** Strale `iso-country-lookup` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    query: z.string().describe(
        "Country name, alpha-2, alpha-3, or numeric code",
    ),
});
