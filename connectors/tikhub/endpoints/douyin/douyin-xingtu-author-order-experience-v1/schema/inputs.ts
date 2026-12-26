// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/douyin/xingtu/author_order_experience_v1 inputs. */
export const zQuery = z.object({
    oAuthorId: z.string().describe("星图达人ID/Xingtu Author ID"),
    period: z.string().describe("时间范围/Time Period").optional(),
});
