import { z } from "zod";

/** Strale `structured-scrape` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    schema: z.record(z.string(), z.unknown()).describe(
        "JSON schema describing the data to extract",
    ),
    url: z.string().describe("URL to scrape"),
});
