import { z } from "zod";

/** GET /v2/media/comments query parameters. */
export const zMediaCommentsQueryParams = z.object({
    id: z.string().min(1).describe(
        "Instagram media ID (numeric pk or pk_userId).",
    ),
    can_support_threading: z.boolean().optional().describe(
        "Include threaded comment metadata when supported by the post.",
    ),
    sort_order: z.enum([
        "popular",
        "recent",
        "meta_verified",
        "followers",
        "following",
        "questions",
        "follower_count",
    ]).optional().describe(
        "Comment ordering. Use 'recent' when paginating to the end of older posts.",
    ),
    safe_int: z.boolean().optional().describe(
        "Convert all big integer IDs in the response to strings.",
    ),
    page_id: z.string().min(1).optional().describe(
        "Short-lived pagination cursor from the previous response's `next_page_id`.",
    ),
}).strict();
