import { z } from "zod";

/** Strale `package-security-audit` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    ecosystem: z.string().describe("npm or pypi").optional(),
    name: z.string().describe("Package name"),
    version: z.string().describe("Version to audit").optional(),
});
