// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/events/search inputs. */
export const zQuery = z.object({
    query: z.string().describe("The query to search for"),
    cursor: z.string().describe("The cursor to paginate to the next page")
        .optional(),
});
