import { z } from "zod";

/** Strale `url-health-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    follow_redirects: z.boolean().optional(),
    timeout: z.number().int().optional(),
    url: z.string().describe("URL to check"),
});
