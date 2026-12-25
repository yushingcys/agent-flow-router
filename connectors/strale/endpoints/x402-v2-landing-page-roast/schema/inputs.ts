import { z } from "zod";

/** Strale `landing-page-roast` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    url: z.string().describe("Landing page URL to analyze"),
});
