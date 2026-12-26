import { z } from "zod";

/** Strale `vendor-risk-assess` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    company: z.string().describe("Company name, CIK, or ticker"),
    domain: z.string().describe("Company domain to assess"),
});
