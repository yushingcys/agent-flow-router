import { z } from "zod";

/** Strale `lead-enrich` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    email: z.string().describe("Prospect email address"),
});
