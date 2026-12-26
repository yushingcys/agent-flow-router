import { z } from "zod";

/** Strale `defi-risk-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    protocol_name: z.string().describe("Protocol name (e.g. Aave, Compound)"),
    protocol_url: z.string().describe("DeFi protocol website URL"),
});
