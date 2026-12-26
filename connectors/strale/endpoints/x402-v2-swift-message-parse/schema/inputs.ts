import { z } from "zod";

/** Strale `swift-message-parse` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    message: z.string().describe("Raw SWIFT message text"),
});
