import { z } from "zod";

/** Strale `port-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    host: z.string(),
    ports: z.unknown().describe(
        "Array of port numbers or comma-separated string",
    ).optional(),
    timeout_ms: z.number().int().optional(),
});
