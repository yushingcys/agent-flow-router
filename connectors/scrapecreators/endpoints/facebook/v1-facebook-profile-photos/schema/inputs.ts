// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/profile/photos inputs. */
export const zQuery = z.object({
    url: z.string().describe("Facebook page URL"),
    next_page_id: z.string().describe("To paginate through to the next page")
        .optional(),
    cursor: z.string().describe("To paginate through to the next page")
        .optional(),
});
