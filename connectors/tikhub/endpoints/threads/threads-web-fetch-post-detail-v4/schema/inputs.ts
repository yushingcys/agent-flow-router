// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/threads/web/fetch_post_detail_v4 inputs. */
export const zQuery = z.object({
    post_id: z.string().max(20).regex(/^([0-9]{1,20}|[A-Za-z0-9_-]{0,11})$/)
        .nullable().describe(
            "数字帖子 ID 或短代码/Numeric post ID or short code",
        ).optional(),
    url: z.string().max(2048).nullable().describe("完整帖子 URL/Full post URL")
        .optional(),
});
