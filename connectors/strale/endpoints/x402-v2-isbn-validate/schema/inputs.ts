import { z } from "zod";

/** Strale `isbn-validate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    isbn: z.string().describe("ISBN-10 or ISBN-13 (e.g. 978-3-16-148410-0)"),
});
