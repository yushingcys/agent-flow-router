import { z } from "zod";

/** Strale `defi-protocol-risk` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    domain: z.string().describe("DeFi protocol domain (e.g. app.aave.com)"),
});
