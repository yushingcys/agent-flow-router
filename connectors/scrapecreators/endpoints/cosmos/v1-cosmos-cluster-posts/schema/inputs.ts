// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/cosmos/cluster/posts inputs. */
export const zQuery = z.object({
    url: z.string().describe("Public Cosmos collection URL."),
    cursor: z.string().describe(
        'Pass the previous response cursor unchanged. Stop when it is null; sending the literal string "null" returns an empty terminal page without fetching or charging.',
    ).optional(),
});
