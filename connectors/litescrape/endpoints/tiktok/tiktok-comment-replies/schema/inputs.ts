import { z } from "zod";

/** GET /tiktok/comment-replies query (https://litescrape.com/docs/tiktok-comment-replies, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokCommentRepliesQuery = z.object({
    comment_id: z.string().regex(/^[0-9]{1,25}$/).describe(
        "ID of the parent TikTok comment; obtain cid from the comments endpoint.",
    ),
    cursor: z.union([
        z.string().regex(/^[0-9]{1,25}$/),
        z.number().int().min(0).max(9223372036854775807),
    ]).describe(
        "Cursor from the previous response; 0 starts from the beginning. Default '0'.",
    ).optional(),
    count: z.number().int().min(1).max(35).describe(
        "Number of results per page. Default 20.",
    ).optional(),
    url: z.string().max(2048).describe(
        "TikTok video, photo/slideshow or vm/vt short-link URL.",
    ).optional(),
    video_id: z.string().regex(/^[0-9]{1,25}$/).describe(
        "TikTok post ID; supply this or url.",
    ).optional(),
}).strict();
