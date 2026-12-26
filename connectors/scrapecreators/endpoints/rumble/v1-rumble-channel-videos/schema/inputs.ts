// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/rumble/channel/videos inputs. */
export const zQuery = z.object({
    handle: z.string().describe(
        "Rumble channel handle. If you'd prefer to use the URL instead, use the url parameter.",
    ).optional(),
    url: z.string().describe(
        "Rumble channel URL. If you'd prefer to use the handle instead, use the handle parameter.",
    ).optional(),
    cursor: z.string().describe(
        "Cursor from the previous response. This is the next page number, like 2 or 3.",
    ).optional(),
});
