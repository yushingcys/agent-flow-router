import { z } from "zod";
import { zCursor, zDateRange } from "../../../schema/common.ts";

/** GET /news/djt */
export const zQueryParams = z.strictObject({
    ...zDateRange,
    limit: z.number().int().min(1).max(500).describe(
        "Rows per page (default 100, max 500).",
    ).optional(),
    cursor: zCursor,
});
