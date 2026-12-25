import { z } from "zod";

/** Strale `shipping-cost-estimate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    destination_country: z.string(),
    origin_country: z.string(),
    service: z.string().optional(),
    weight_kg: z.number(),
});
