// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/marketplace/location/search inputs. */
export const zQuery = z.object({
    query: z.string().describe("Location search query"),
});
