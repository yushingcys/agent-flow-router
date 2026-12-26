import { z } from "zod";

/** Strale `breach-exposure-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    domain: z.string().describe(
        "Hostname of the company whose breach history you want, such as adobe.com",
    ),
});
