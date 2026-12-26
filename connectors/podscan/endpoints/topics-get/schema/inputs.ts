import { z } from "zod";
import { zTopicId } from "../../../schema/common.ts";

/** GET /topics/{topicId} */
export const zPathParams = z.strictObject({
    topicId: zTopicId,
});

export const zQueryParams = z.strictObject({
    with_history: z.boolean().describe(
        "Add daily counts for the last 30 days (default false).",
    ).optional(),
});
