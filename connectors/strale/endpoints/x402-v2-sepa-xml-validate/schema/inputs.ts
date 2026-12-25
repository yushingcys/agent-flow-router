import { z } from "zod";

/** Strale `sepa-xml-validate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    xml: z.string().describe("SEPA XML string"),
});
