// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/youtube/search/typeahead inputs. */
export const zQuery = z.object({
    query: z.string().describe("Partial or complete YouTube search query"),
});
