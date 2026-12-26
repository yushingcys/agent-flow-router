import { z } from "zod";

/** Strale `paid-api-preflight` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    url: z.string().describe(
        "The paid API endpoint URL to check before paying",
    ),
});
