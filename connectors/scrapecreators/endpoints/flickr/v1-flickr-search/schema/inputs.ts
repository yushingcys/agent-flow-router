// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/flickr/search inputs. */
export const zQuery = z.object({
    query: z.string().describe("Keyword or phrase to search for."),
    cursor: z.string().describe(
        "Cursor from the previous response. Reuse the original query or profile URL.",
    ).optional(),
});
