import { z } from "zod";
import { zPublisherId } from "../../../schema/common.ts";

/** GET /publishers/{publisherId} */
export const zPathParams = z.strictObject({
    publisherId: zPublisherId,
});

export const zQueryParams = z.strictObject({
    with_podcasts: z.boolean().describe("Add its podcasts (default false).")
        .optional(),
    podcasts_limit: z.number().int().min(1).max(50).describe(
        "How many podcasts to add (default 10, max 50).",
    ).optional(),
});
