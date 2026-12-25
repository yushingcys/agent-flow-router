import { z } from "zod";

/** Strale `tool-call-validate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    expected_schema: z.record(z.string(), z.unknown()),
    tool_input: z.record(z.string(), z.unknown()),
    tool_name: z.string(),
});
