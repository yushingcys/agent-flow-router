import { z } from "zod";
import { zPage, zPublisherId } from "../../../schema/common.ts";

/** GET /publishers/{publisherId}/podcasts */
export const zPathParams = z.strictObject({
    publisherId: zPublisherId,
});

export const zQueryParams = z.strictObject({
    per_page: z.number().int().min(1).max(100).describe(
        "Results per page (default 25, max 100).",
    ).optional(),
    page: zPage,
});
