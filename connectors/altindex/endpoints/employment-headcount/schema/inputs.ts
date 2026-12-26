import { z } from "zod";
import { zSeriesParams } from "../../../schema/common.ts";

/** GET /employment/headcount */
export const zQueryParams = z.strictObject({
    ...zSeriesParams,
});
