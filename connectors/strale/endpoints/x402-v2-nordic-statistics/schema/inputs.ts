import { z } from "zod";

/** Strale `nordic-statistics` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    filters: z.record(z.string(), z.unknown()),
    office: z.enum(["SCB", "SSB", "STATFIN"]),
    since_period: z.string().regex(/^\d{4}(-Q[1-4]|-(0[1-9]|1[0-2]))?$/)
        .optional(),
    table: z.string().min(1).describe(
        "A table id from the curated allowlist for the selected office.",
    ),
    until_period: z.string().regex(/^\d{4}(-Q[1-4]|-(0[1-9]|1[0-2]))?$/)
        .optional(),
}).strict();
