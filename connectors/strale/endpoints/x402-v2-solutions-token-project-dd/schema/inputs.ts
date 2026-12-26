import { z } from "zod";

/** Strale `token-project-dd` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    domain: z.string().describe(
        "Token project website domain (e.g. uniswap.org)",
    ),
    entity_name: z.string().describe(
        "Project or company name for sanctions screening",
    ),
});
