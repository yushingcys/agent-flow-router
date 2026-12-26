import { z } from "zod";
import { zTopicId } from "../../../schema/common.ts";

/** GET /topics/{topicId}/related */
export const zPathParams = z.strictObject({
    topicId: zTopicId,
});
