import { z } from "zod";

/** Strale `exchange-rate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    from: z.string().describe("Source currency (ISO 4217, e.g. USD)"),
    to: z.string().describe("Target currency (ISO 4217, e.g. EUR)"),
});
