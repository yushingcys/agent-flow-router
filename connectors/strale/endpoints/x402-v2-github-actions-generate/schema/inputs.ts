import { z } from "zod";

/** Strale `github-actions-generate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    deploy_target: z.string().optional(),
    framework: z.string().optional(),
    language: z.string(),
    steps: z.array(z.unknown()).optional(),
    triggers: z.array(z.unknown()).optional(),
});
