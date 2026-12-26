// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/kwai/user/posts inputs. */
export const zQuery = z.object({
    handle: z.string().describe("Kwai profile handle. Use this or url.")
        .optional(),
    url: z.string().describe("Kwai profile URL. Use this or handle.")
        .optional(),
    count: z.number().describe("Number of posts to return, max 50").optional(),
    cursor: z.string().describe(
        "Cursor from the previous response for the next page",
    ).optional(),
});
