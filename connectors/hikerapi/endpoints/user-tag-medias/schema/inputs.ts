import { z } from "zod";

/** GET /v2/user/tag/medias query parameters (faithful OpenAPI mirror). */
export const zUserTagMediasQueryParams = z.object({
    user_id: z.string().min(1).optional().describe(
        "Numeric Instagram user ID (pk) whose tagged posts to fetch.",
    ),
    page_id: z.string().min(1).optional().describe(
        "Short-lived pagination cursor from the previous response's `next_page_id`.",
    ),
    safe_int: z.boolean().optional().describe(
        "Convert all big integer IDs in the response to strings.",
    ),
}).strict();
