// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/instagram/search inputs. */
export const zQuery = z.object({
    query: z.string().describe(
        "The username, hashtag, place, or keyword to search for.",
    ),
});
