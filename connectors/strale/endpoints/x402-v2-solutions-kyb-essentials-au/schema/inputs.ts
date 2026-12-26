import { z } from "zod";

/** Strale `kyb-essentials-au` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    abn: z.string().describe("Australian Business Number (11 digits)"),
});
