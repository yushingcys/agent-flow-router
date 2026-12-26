import { z } from "zod";
import { zSeriesParams } from "../../../schema/common.ts";

/** GET /social/audience */
export const zQueryParams = z.strictObject({
    platform: z.enum([
        "reddit",
        "stocktwits",
        "x",
        "linkedin",
        "facebook",
        "instagram",
        "youtube",
        "tiktok",
        "threads",
        "pinterest",
    ]).describe("Platform to read."),
    ...zSeriesParams,
});
