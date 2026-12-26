import { z } from "zod";

/** Strale `vasp-non-compliant-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    entity_name: z.string().describe("Company or entity name to check"),
    website: z.string().describe("Entity website (optional)").optional(),
});
