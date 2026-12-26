import { z } from "zod";

/** Strale `verify-us-company` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company: z.string().describe("CIK number, ticker symbol, or company name"),
});
