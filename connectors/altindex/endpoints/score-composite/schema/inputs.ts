import { z } from "zod";
import { zSeriesParams } from "../../../schema/common.ts";

/** GET /score/composite */
export const zQueryParams = z.strictObject({
    ...zSeriesParams,
});
