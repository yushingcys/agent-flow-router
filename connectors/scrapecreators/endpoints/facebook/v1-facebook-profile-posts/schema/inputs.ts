// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/profile/posts inputs. */
export const zQuery = z.object({
    url: z.string().describe("Facebook profile URL").optional(),
    pageId: z.string().describe("Facebook profile page id").optional(),
    cursor: z.string().describe("To paginate through the posts").optional(),
});
