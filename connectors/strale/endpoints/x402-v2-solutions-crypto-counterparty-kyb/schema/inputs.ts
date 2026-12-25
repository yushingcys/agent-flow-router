import { z } from "zod";

/** Strale `crypto-counterparty-kyb` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    entity_name: z.string().describe("Legal entity or company name"),
    entity_website: z.string().describe("Entity's website URL"),
});
