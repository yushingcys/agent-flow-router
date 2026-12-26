import { z } from "zod";

/** Strale `eori-validate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    eori: z.string().describe("EORI number (e.g. DE123456789012345)"),
});
