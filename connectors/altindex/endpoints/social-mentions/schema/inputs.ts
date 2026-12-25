import { z } from "zod";
import { zSeriesParams } from "../../../schema/common.ts";

/** GET /social/mentions */
export const zQueryParams = z.strictObject({
    platform: z.enum(["reddit", "stocktwits", "x", "wikipedia"]).describe(
        "Platform to read.",
    ),
    ...zSeriesParams,
});
