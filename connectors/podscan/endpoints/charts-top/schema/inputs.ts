import { z } from "zod";
import {
    zChartCategory,
    zChartPlatform,
    zCountryCode,
} from "../../../schema/common.ts";

/** GET /charts/{platform}/{countryCode}/{category}/top */
export const zPathParams = z.strictObject({
    platform: zChartPlatform,
    countryCode: zCountryCode,
    category: zChartCategory,
});

export const zQueryParams = z.strictObject({
    limit: z.number().int().min(1).max(200).describe(
        "Podcasts to return (default 10). Apple has up to 200, Spotify up " +
            "to 50.",
    ).optional(),
});
