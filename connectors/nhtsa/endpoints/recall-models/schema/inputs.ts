import { z } from "zod";

/** GET /products/vehicle/models query parameters. */
export const zRecallModelsQuery = z.strictObject({
    modelYear: z.number().int().min(1949).describe(
        "Four-digit model year, for example 2022.",
    ),
    make: z.string().min(1).describe("Vehicle make, for example `ford`."),
    issueType: z.literal("r").describe("`r` lists models with recalls."),
});
