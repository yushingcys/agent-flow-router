// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/video/comment/replies inputs. */
export const zQuery = z.object({
    comment_id: z.string().describe(
        "TikTok comment ID. This is the cid from the comments endpoint.",
    ),
    url: z.string().describe(
        "TikTok video URL. This is the url from the comments endpoint.",
    ),
    cursor: z.number().describe(
        "Cursor to get more replies. Get 'cursor' from previous response.",
    ).optional(),
});
