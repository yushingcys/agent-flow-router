import { z } from "zod";
import { zEntityId } from "../../../schema/common.ts";

/** GET /entities/{entityId}/similar */
export const zPathParams = z.strictObject({
    entityId: zEntityId,
});

export const zQueryParams = z.strictObject({
    limit: z.number().int().min(1).max(50).describe(
        "Results to return (default 10, max 50).",
    ).optional(),
    min_score: z.number().min(0).max(1).describe(
        "Lowest similarity, 0 to 1 (default 0.5).",
    ).optional(),
});
