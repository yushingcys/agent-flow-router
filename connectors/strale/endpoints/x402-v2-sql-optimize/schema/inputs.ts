import { z } from "zod";

/** Strale `sql-optimize` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    dialect: z.string().optional(),
    sql: z.string(),
    table_schema: z.string().optional(),
});
