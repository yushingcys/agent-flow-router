import { z } from "zod";
import { zEntityId } from "../../../schema/common.ts";

/** GET /entities/{entityId} */
export const zPathParams = z.strictObject({
    entityId: zEntityId,
});

export const zQueryParams = z.strictObject({
    with_appearances: z.boolean().describe(
        "Add the latest appearances (default false).",
    ).optional(),
    appearances_limit: z.number().int().min(1).max(50).describe(
        "How many appearances to add (default 10, max 50).",
    ).optional(),
});
