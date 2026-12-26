import { z } from "zod";

/** Strale `workflow-security-audit` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    workflow: z.string().describe("GitHub Actions workflow YAML content"),
});
