import { z } from "zod";

/** GET /instagram/similar-profiles query (https://litescrape.com/docs/instagram-similar-profiles, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zInstagramSimilarProfilesQuery = z.object({
    handle: z.string().regex(/^[A-Za-z0-9_.]{1,30}$/).describe(
        "Enter the source username without @. Only hashtags used on at least two source posts count. A match shares two such tags or uses one on two posts. Results rank by distinct shared tags, then matching posts. Accounts with no repeated hashtags return an empty list.",
    ),
}).strict();
