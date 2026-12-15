// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/instagram/search/profiles inputs. */
export const zQuery = z.object({
    query: z.string().describe("The profile name or username to search for."),
});
