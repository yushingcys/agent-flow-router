import { z } from "zod";

/** Strale `http-to-curl` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    auth: z.record(z.string(), z.unknown()).optional(),
    body: z.unknown().optional(),
    headers: z.record(z.string(), z.unknown()).optional(),
    method: z.string().optional(),
    url: z.string(),
});
