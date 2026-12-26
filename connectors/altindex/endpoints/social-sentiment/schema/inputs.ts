import { z } from "zod";
import { zSeriesParams } from "../../../schema/common.ts";

/** GET /social/sentiment */
export const zQueryParams = z.strictObject({
    platform: z.enum(["reddit", "stocktwits", "x"]).describe(
        "Platform to read.",
    ),
    ...zSeriesParams,
});
