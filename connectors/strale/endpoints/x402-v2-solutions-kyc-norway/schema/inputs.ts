import { z } from "zod";

/** Strale `kyc-norway` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    org_number: z.string().describe("Norwegian organization number"),
});
