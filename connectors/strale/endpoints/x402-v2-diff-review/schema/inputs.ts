import { z } from "zod";

/** Strale `diff-review` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    context: z.string().describe(
        'Optional project context (e.g. "TypeScript API server using Hono")',
    ).optional(),
    diff: z.string().describe("Unified diff text (output of `git diff`)"),
    focus: z.string().describe(
        "Optional focus area (bugs, security, performance, test-gaps, or all)",
    ).optional(),
});
