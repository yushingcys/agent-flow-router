import { z } from "zod";
import {
    zChartCategory,
    zChartPlatform,
    zCountryCode,
} from "../../../schema/common.ts";

/** GET /charts/{platform}/{countryCode}/{category}/movements */
export const zPathParams = z.strictObject({
    platform: zChartPlatform,
    countryCode: zCountryCode,
    category: zChartCategory,
});

export const zQueryParams = z.strictObject({
    days: z.number().int().min(1).max(30).describe(
        "How many days back to compare (default 7).",
    ).optional(),
});
