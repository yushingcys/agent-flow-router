// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/instagram/search/popular inputs. */
export const zQuery = z.object({
    query: z.string().describe("The Popular topic to search for."),
    cursor: z.string().describe(
        "The opaque cursor returned by the previous response. Use it with the same query to fetch the next page of posts.",
    ).optional(),
});
