import { z } from "zod";
import { zSeriesParams } from "../../../schema/common.ts";

/** GET /employment/jobs */
export const zQueryParams = z.strictObject({
    ...zSeriesParams,
});
