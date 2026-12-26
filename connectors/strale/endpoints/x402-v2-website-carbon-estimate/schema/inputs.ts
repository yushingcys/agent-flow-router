import { z } from "zod";

/** Strale `website-carbon-estimate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    url: z.string(),
});
