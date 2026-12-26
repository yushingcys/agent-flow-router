// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/cosmos/search inputs. */
export const zQuery = z.object({
    query: z.string().describe("Search text."),
    cursor: z.string().describe(
        'Pass the previous response cursor unchanged. Stop when it is null; sending the literal string "null" returns an empty terminal page without fetching or charging.',
    ).optional(),
});
