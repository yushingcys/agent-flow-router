import { z } from "zod";

/** GET /v2/user/by/username query parameters. */
export const zUserByUsernameQueryParams = z.object({
    username: z.string().min(1).describe(
        "Instagram username (handle without leading @).",
    ),
    safe_int: z.boolean().optional().describe(
        "Convert all big integer IDs in the response to strings.",
    ),
}).strict();
