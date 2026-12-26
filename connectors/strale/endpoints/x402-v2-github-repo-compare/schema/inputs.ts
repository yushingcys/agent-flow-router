import { z } from "zod";

/** Strale `github-repo-compare` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    repo_a: z.string().describe("owner/repo"),
    repo_b: z.string().describe("owner/repo"),
});
