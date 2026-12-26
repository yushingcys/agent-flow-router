import { z } from "zod";
import { zDemandFilters } from "../../../schema/common.ts";

/** GET /v1/audience */
export const zQueryParams = z.strictObject({
    destination: z.string().min(1).describe(
        "Destination as Level:Code, like Country:FR.",
    ),
    origin: z.string().min(1).describe(
        "Origin as Level:Code, like Country:US, or global (default all).",
    ).optional(),
    limit: z.number().int().min(1).max(200).describe(
        "Rows to return (default 20, max 200).",
    ).optional(),
    snapshot_window_days: z.number().int().min(2).max(90).describe(
        "Recent days of searches to add up (default 7).",
    ).optional(),
    ...zDemandFilters,
});
