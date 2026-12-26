import { z } from "zod";

/** Strale `terms-of-service-extract` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    url: z.string().describe("Company website URL"),
});
