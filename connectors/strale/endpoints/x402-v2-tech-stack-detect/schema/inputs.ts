import { z } from "zod";

/** Strale `tech-stack-detect` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    domain: z.string().describe(
        "Domain name (e.g. example.com) - use this or url",
    ).optional(),
    url: z.string().describe("Website URL (e.g. https://example.com)")
        .optional(),
});
