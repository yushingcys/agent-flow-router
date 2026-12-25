import { z } from "zod";

/** GET /instagram/trending-reels query (https://litescrape.com/docs/instagram-trending-reels, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramTrendingReelsQuery = z.object({}).strict();
