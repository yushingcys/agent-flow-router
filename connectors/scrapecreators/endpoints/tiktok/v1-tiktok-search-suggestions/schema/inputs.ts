// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/search/suggestions inputs. */
export const zQuery = z.object({
    query: z.string().describe("Search query to get suggestions for"),
    region: z.string().describe("Region code for suggestions").optional(),
});
