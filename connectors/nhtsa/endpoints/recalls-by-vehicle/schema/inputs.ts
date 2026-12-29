import { z } from "zod";

/** GET /recalls/recallsByVehicle query parameters. */
export const zRecallsByVehicleQuery = z.strictObject({
    make: z.string().min(1).describe("Vehicle make, for example `ford`."),
    model: z.string().min(1).describe(
        "Model as NHTSA files it, for example `bronco sport`. List the " +
            "names with `nhtsa#recalls/models`.",
    ),
    modelYear: z.number().int().min(1949).describe(
        "Four-digit model year, for example 2022.",
    ),
});
