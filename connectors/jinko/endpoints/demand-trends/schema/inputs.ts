import { z } from "zod";
import { zDemandFilters, zTrendWindow } from "../../../schema/common.ts";

/** GET /v1/trend */
export const zQueryParams = z.strictObject({
    origins: z.string().min(1).describe(
        "Comma-separated origins, like Country:US,Country:CA.",
    ),
    destinations: z.string().min(1).describe(
        "Comma-separated destinations, like Country:FR.",
    ),
    ...zTrendWindow,
    ...zDemandFilters,
});
