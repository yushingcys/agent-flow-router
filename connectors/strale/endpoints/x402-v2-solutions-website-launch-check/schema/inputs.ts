import { z } from "zod";

/** Strale `website-launch-check` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    url: z.string().describe(
        "The site to check: a full URL, or a bare domain such as example.com (https:// is added)",
    ),
});
