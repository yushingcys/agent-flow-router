import { z } from "zod";

/** GET /v3/media/likers query parameters. */
export const zMediaLikersQueryParams = z.object({
    id: z.string().min(1).describe(
        "Instagram media ID (numeric pk or pk_userId).",
    ),
    safe_int: z.boolean().optional().describe(
        "Convert all big integer IDs in the response to strings.",
    ),
}).strict();
