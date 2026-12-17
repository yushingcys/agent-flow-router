// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/instagram/user/highlights inputs. */
export const zQuery = z.object({
    user_id: z.string().describe(
        "Instagram user id. Use for faster response times.",
    ).optional(),
    handle: z.string().describe(
        "Instagram handle. Use user_id for faster response times.",
    ).optional(),
});
