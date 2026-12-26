import { z } from "zod";

/** Strale `json-schema-validate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    data: z.unknown().describe("JSON data to validate"),
    schema: z.record(z.string(), z.unknown()).describe(
        "JSON Schema to validate against",
    ),
});
