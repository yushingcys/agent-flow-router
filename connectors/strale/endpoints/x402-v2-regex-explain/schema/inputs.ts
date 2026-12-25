import { z } from "zod";

/** Strale `regex-explain` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    regex: z.string(),
    test_strings: z.array(z.unknown()).optional(),
});
