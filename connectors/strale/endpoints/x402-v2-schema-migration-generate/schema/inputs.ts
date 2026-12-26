import { z } from "zod";

/** Strale `schema-migration-generate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    current_schema: z.string().optional(),
    desired_schema: z.string(),
    orm: z.string().describe("drizzle/prisma/knex/raw").optional(),
});
