import { z } from "zod";

/** Strale `page-exists` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    timeout_ms: z.number().int().describe(
        "Request timeout in milliseconds (clamped to 1000-30000, default 10000)",
    ).optional(),
    url: z.string().describe("URL to check for content-level existence"),
});
