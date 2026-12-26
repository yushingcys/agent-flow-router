import { z } from "zod";

/** Strale `us-product-recall-search` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    date_from: z.string().describe(
        "ISO date (YYYY-MM-DD) - only recalls on or after this date",
    ).optional(),
    date_to: z.string().describe(
        "ISO date (YYYY-MM-DD) - only recalls on or before this date",
    ).optional(),
    manufacturer: z.string().describe(
        "Company name, with or without its legal form. Looked for in the title and as manufacturer, importer, distributor or seller. With query, both must match",
    ).optional(),
    query: z.string().describe(
        "Product keyword or phrase, looked for in recall titles. For a company, use manufacturer",
    ).optional(),
    task: z.string().describe("Free-text alias for query").optional(),
});
