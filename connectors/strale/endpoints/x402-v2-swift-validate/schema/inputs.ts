import { z } from "zod";

/** Strale `swift-validate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    swift: z.string().describe("SWIFT/BIC code (e.g. DABASESX)"),
});
