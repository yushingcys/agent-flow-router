import { z } from "zod";

/** Strale `xml-to-json` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    xml_string: z.string(),
});
