import { z } from "zod";

/** Strale `kyc-finland` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    business_id: z.string().describe("Finnish business ID (Y-tunnus)"),
});
