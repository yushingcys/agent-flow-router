import { z } from "zod";
import { zPage, zTopicId } from "../../../schema/common.ts";

/** GET /topics/{topicId}/demographics */
export const zPathParams = z.strictObject({
    topicId: zTopicId,
});

export const zQueryParams = z.strictObject({
    per_page: z.number().int().min(1).max(100).describe(
        "Results per page (default 20, max 100).",
    ).optional(),
    page: zPage,
});
