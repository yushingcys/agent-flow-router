import { z } from "zod";

/** Strale `incoterms-explain` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    incoterm: z.string().describe("Incoterm code (EXW/FOB/CIF/DDP/etc)"),
});
