// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/translate_comment inputs. */
export const zQuery = z.object({
    comment_id: z.string().describe(
        "评论ID或帖子caption的media_id/Comment ID or caption media ID",
    ),
});
