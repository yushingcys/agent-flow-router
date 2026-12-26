// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/threads/search/users inputs. */
export const zQuery = z.object({
    query: z.string().describe("Username to search for"),
});
