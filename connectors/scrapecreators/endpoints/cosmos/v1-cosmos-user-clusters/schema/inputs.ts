// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/cosmos/user/clusters inputs. */
export const zQuery = z.object({
    handle: z.string().describe("Cosmos username without a profile URL."),
    cursor: z.string().describe(
        'Pass the previous response cursor unchanged. Stop when it is null; sending the literal string "null" returns an empty terminal page without fetching or charging.',
    ).optional(),
});
