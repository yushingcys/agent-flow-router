import { z } from "zod";

/** Strale `sql-generate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    dialect: z.string().describe("postgres/mysql/sqlite/mssql").optional(),
    natural_language_query: z.string(),
    table_schema: z.string().optional(),
});
