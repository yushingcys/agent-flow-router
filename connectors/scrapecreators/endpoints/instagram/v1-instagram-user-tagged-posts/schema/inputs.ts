// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/instagram/user/tagged-posts inputs. */
export const zQuery = z.object({
    user_id: z.string().describe("Numeric Instagram user ID."),
    cursor: z.string().describe("Cursor returned by the previous response.")
        .optional(),
});
