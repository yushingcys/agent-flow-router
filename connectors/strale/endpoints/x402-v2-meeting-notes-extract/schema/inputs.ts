import { z } from "zod";

/** Strale `meeting-notes-extract` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    transcript: z.string().describe("Meeting transcript text"),
});
