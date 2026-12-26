import { z } from "zod";

/** Strale `web3-vasp-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    entity_name: z.string().describe("CASP/VASP name or company name"),
    website: z.string().describe("Entity website domain").optional(),
});
