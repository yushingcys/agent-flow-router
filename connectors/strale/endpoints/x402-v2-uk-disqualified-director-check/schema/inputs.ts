import { z } from "zod";

/** Strale `uk-disqualified-director-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    name: z.string().describe(
        "Individual's name to search for in the disqualified officers register",
    ).optional(),
    officer_id: z.string().describe(
        "Companies House disqualified-officer ID (from a prior search's candidates[].officer_id) - fetches full disqualification detail",
    ).optional(),
    task: z.string().describe("Free-text alias for name").optional(),
});
