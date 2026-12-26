import { z } from "zod";
import {
    zChartCategory,
    zChartPlatform,
    zCountryCode,
} from "../../../schema/common.ts";

/** GET /charts/{platform}/{countryCode}/{category} */
export const zPathParams = z.strictObject({
    platform: zChartPlatform,
    countryCode: zCountryCode,
    category: zChartCategory,
});
