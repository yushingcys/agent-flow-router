import { z } from "zod";
import { zSeriesParams } from "../../../schema/common.ts";

/** GET /news/volume */
export const zQueryParams = z.strictObject({
    ...zSeriesParams,
});
