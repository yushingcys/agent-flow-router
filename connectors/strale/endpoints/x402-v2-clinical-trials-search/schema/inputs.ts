import { z } from "zod";

/** Strale `clinical-trials-search` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    limit: z.number().int().describe("Studies to return, 1-20. Default: 10")
        .optional(),
    query: z.string().describe(
        "Search terms - a condition, intervention, sponsor or free text",
    ),
    status: z.string().describe(
        "Optional recruitment filter: recruiting, not_yet_recruiting, active_not_recruiting, completed, terminated, withdrawn, suspended",
    ).optional(),
});
