import { z } from "zod";
import { zDemandFilters, zTrendWindow } from "../../../schema/common.ts";

/** GET /v1/destination/trend */
export const zQueryParams = z.strictObject({
    origin: z.string().min(1).describe(
        "Origin as Level:Code, like Country:US or City:PAR, or global.",
    ),
    level: z.enum(["country", "city"]).describe(
        "Rank countries (default) or cities.",
    ).optional(),
    destination_country: z.string().regex(/^Country:[A-Z]{2}$/).describe(
        "Only cities of this country, like Country:FR. Needs level city.",
    ).optional(),
    limit: z.number().int().min(1).max(50).describe(
        "Series to return (default 10, max 50).",
    ).optional(),
    ...zTrendWindow,
    ...zDemandFilters,
});
