// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/flickr/user/posts inputs. */
export const zQuery = z.object({
    url: z.string().describe("Flickr profile or photostream URL."),
    cursor: z.string().describe(
        "Cursor from the previous response. Reuse the original query or profile URL.",
    ).optional(),
});
