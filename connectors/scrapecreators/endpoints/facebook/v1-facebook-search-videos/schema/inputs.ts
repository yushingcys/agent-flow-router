// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/search/videos inputs. */
export const zQuery = z.object({
    query: z.string().describe("The keyword or phrase to search for"),
    cursor: z.string().describe(
        "The opaque cursor returned by the previous response. Keep the query unchanged when paginating. Stop when cursor is null or has_more is false.",
    ).optional(),
});
