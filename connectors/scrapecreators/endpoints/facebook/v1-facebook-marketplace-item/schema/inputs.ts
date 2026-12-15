// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/marketplace/item inputs. */
export const zQuery = z.object({
    id: z.string().describe("Facebook Marketplace item id").optional(),
    url: z.string().describe("Facebook Marketplace item URL").optional(),
});
