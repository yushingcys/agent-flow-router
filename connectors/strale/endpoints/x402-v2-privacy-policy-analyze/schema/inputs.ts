import { z } from "zod";

/** Strale `privacy-policy-analyze` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    url: z.string().describe("Company website URL"),
});
