// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/twitch/user/videos inputs. */
export const zQuery = z.object({
    handle: z.string().describe("Twitch handle"),
    filter_by: z.enum(["HIGHLIGHT", "ARCHIVE", "UPLOAD"]).describe("Filter by")
        .optional(),
    sort_by: z.enum(["TIME", "VIEWS"]).describe("Sort by").optional(),
});
