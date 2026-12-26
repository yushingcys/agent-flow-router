// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/profile/videos inputs. */
export const zQuery = z.object({
    url: z.string().describe(
        "Facebook Page or profile URL. Replace YOUR_PAGE with the Page or profile you want to query. Required for the first request; omit on subsequent requests.",
    ).optional(),
    cursor: z.string().describe(
        "Opaque cursor from the previous response. Send it unchanged without url. Stop when the response cursor is null.",
    ).optional(),
});
