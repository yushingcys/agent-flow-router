import { z } from "zod";
import { zChartPlatform, zCountryCode } from "../../../schema/common.ts";

/** GET /charts/{platform}/{countryCode}/categories */
export const zPathParams = z.strictObject({
    platform: zChartPlatform,
    countryCode: zCountryCode,
});
