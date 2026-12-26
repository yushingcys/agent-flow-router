// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_post_info inputs. */
export const zQuery = z.object({
    media_id: z.string().nullable().describe(
        "帖子媒体ID/Post media ID（与 url 二选一）",
    ).optional(),
    url: z.string().nullable().describe(
        "帖子URL/Post URL（与 media_id 二选一；支持 /p/、/reel/、/reels/、/tv/ 形式）",
    ).optional(),
});
