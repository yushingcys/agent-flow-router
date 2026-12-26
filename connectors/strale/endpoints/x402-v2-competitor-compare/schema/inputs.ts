import { z } from "zod";

/** Strale `competitor-compare` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    domain1: z.string().describe("First company domain"),
    domain2: z.string().describe("Second company domain"),
});
