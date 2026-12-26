import { z } from "zod";

/** Strale `ssl-certificate-chain` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    host: z.string(),
    port: z.number().int().optional(),
});
