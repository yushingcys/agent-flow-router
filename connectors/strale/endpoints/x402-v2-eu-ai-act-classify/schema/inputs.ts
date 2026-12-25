import { z } from "zod";

/** Strale `eu-ai-act-classify` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    description: z.string().describe("Description of the AI system"),
});
