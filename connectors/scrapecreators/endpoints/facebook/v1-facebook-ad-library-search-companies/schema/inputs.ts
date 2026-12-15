// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/adLibrary/search/companies inputs. */
export const zQuery = z.object({
    query: z.string().describe("Keyword to search for"),
});
