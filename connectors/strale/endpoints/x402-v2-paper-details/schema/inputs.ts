import { z } from "zod";

/** Strale `paper-details` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    doi: z.string().describe(
        "A DOI (10.1038/s41586-020-2649-2 or https://doi.org/...), or an OpenAlex work id such as W3035965352",
    ),
});
