// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/twitter/search/posts inputs. */
export const zQuery = z.object({
    query: z.string().describe(
        "Keyword or phrase to search for in Google-indexed public X/Twitter posts",
    ),
    cursor: z.string().describe(
        "Pass the cursor returned by the previous response. Supported page cursors are 1 through 11. A null response cursor means there are no more pages.",
    ).optional(),
});
