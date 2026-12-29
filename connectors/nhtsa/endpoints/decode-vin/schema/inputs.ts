import { z } from "zod";

/** GET /vehicles/DecodeVinValuesExtended/{vin} path and query parameters. */
export const zDecodeVinPath = z.strictObject({
    vin: z.string().min(1).describe(
        "The 17-character VIN. A partial VIN works with `*` for unknown " +
            "characters.",
    ),
});

export const zDecodeVinQuery = z.strictObject({
    format: z.literal("json").describe("Response format."),
    modelyear: z.number().int().describe(
        "Model year, which helps with a partial VIN.",
    ).optional(),
});
