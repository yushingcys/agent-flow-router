// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_comment_replies inputs. */
export const zQuery = z.object({
    media_id: z.string().describe("帖子媒体ID/Post media ID"),
    comment_id: z.string().describe("父评论ID/Parent comment ID"),
    min_id: z.string().describe(
        "分页游标，首次请求不传，从上一次响应的 next_min_child_cursor 获取/Pagination cursor, omit for first request, get from previous response next_min_child_cursor",
    ).optional(),
});
