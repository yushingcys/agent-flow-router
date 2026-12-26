import { z } from "zod";

/** Strale `openapi-validate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    spec: z.unknown().describe("OpenAPI spec as JSON string or object"),
});
