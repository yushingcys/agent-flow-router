import { z } from "zod";

/** Strale `doi-resolve` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    doi: z.string().describe(
        "A bare DOI (10.1038/nature12373), a doi: prefixed string, or any doi.org URL",
    ),
});
