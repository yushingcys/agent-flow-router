import { z } from "zod";

/** Strale `license-compatibility-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    licenses: z.array(z.string()).describe("SPDX license identifiers"),
    use_case: z.string().describe("commercial, open-source, saas, internal")
        .optional(),
});
