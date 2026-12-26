// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/get_hashtag_posts inputs. */
export const zQuery = z.object({
    tag: z.string().describe(
        "话题关键词（不含#号）/Hashtag keyword (without #)",
    ),
    max_id: z.string().describe("翻页游标/Pagination cursor").optional(),
});
