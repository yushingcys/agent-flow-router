import { z } from "zod";
import { zSeriesParams } from "../../../schema/common.ts";

/** GET /employment/ratings */
export const zQueryParams = z.strictObject({
    ...zSeriesParams,
});
