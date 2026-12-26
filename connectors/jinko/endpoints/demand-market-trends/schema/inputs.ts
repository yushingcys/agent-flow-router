import { z } from "zod";
import { zDemandFilters, zTrendWindow } from "../../../schema/common.ts";

/** GET /v1/market/trend */
export const zQueryParams = z.strictObject({
    destination: z.string().min(1).describe(
        "Destination as Level:Code, like Country:FR.",
    ),
    level: z.enum(["country", "city"]).describe(
        "Rank countries (default) or cities.",
    ).optional(),
    origin_country: z.string().regex(/^Country:[A-Z]{2}$/).describe(
        "Only cities of this country, like Country:US. Needs level city.",
    ).optional(),
    limit: z.number().int().min(1).max(50).describe(
        "Series to return (default 10, max 50).",
    ).optional(),
    ...zTrendWindow,
    ...zDemandFilters,
});
