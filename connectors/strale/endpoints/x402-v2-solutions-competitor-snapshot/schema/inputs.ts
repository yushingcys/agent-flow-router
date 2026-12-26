import { z } from "zod";

/** Strale `competitor-snapshot` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    brand_username: z.string().describe("Social media username (optional)")
        .optional(),
    competitor_url: z.string(),
});
