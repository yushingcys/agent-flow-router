import { z } from "zod";

/** GET /tiktok/search-users query (https://litescrape.com/docs/tiktok-search-users, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zTiktokSearchUsersQuery = z.object({
    query: z.string().min(1).max(500).describe("Username or name."),
    trim: z.boolean().describe(
        "Return a compact version of each account. Default false.",
    ).optional(),
    cursor: z.number().int().min(0).max(0).describe(
        "Starting position. Default 0.",
    ).optional(),
}).strict();
