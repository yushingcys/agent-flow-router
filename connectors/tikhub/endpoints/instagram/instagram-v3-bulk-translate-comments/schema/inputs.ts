// GENERATED from https://api.tikhub.io/openapi.json.
import { z } from "zod";

/** GET /api/v1/instagram/v3/bulk_translate_comments inputs. */
export const zQuery = z.object({
    comment_ids: z.string().describe(
        "评论ID列表，逗号分隔/Comment ID list, comma separated",
    ),
});
