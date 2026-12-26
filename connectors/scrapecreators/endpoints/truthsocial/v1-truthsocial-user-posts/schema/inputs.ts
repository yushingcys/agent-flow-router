// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/truthsocial/user/posts inputs. */
export const zQuery = z.object({
    handle: z.string().describe("Truth Social username").optional(),
    user_id: z.string().describe(
        "Truth Social user id. Use this for faster response times. Trumps is 107780257626128497. It is the 'id' field in the profile endpoint.",
    ).optional(),
    trim: z.boolean().describe(
        "Set to true for a trimmed down version of the response",
    ).optional(),
    next_max_id: z.string().describe("Used to paginate to next page")
        .optional(),
});
