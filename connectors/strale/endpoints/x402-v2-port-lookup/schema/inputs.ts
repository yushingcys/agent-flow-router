import { z } from "zod";

/** Strale `port-lookup` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    query: z.string().describe(
        "Port name, UN/LOCODE or country (e.g. Rotterdam, SEGOT, US)",
    ),
});
