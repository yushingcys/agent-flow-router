import { z } from "zod";
import { zDemandFilters, zTrendWindow } from "../../../schema/common.ts";

/** GET /v1/audience/trend */
export const zQueryParams = z.strictObject({
    destination: z.string().min(1).describe(
        "Destination as Level:Code, like Country:FR.",
    ),
    origin: z.string().min(1).describe(
        "Origin as Level:Code, like Country:US, or global (default all).",
    ).optional(),
    limit: z.number().int().min(1).max(50).describe(
        "Series to return (default 10, max 50).",
    ).optional(),
    ...zTrendWindow,
    ...zDemandFilters,
});
