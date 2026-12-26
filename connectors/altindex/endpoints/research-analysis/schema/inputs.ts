import { z } from "zod";
import { zSeriesParams } from "../../../schema/common.ts";

/** GET /research/analysis */
export const zQueryParams = z.strictObject({
    ...zSeriesParams,
});
