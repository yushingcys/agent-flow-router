import { z } from "zod";
import { zDemandFilters } from "../../../schema/common.ts";

/** GET /v1/destination */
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
    limit: z.number().int().min(1).max(200).describe(
        "Rows to return (default 20, max 200).",
    ).optional(),
    snapshot_window_days: z.number().int().min(2).max(90).describe(
        "Recent days of searches to add up (default 7).",
    ).optional(),
    ...zDemandFilters,
});
