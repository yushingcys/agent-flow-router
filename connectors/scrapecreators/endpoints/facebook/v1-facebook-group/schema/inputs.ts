// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/group inputs. */
export const zQuery = z.object({
    url: z.string().describe(
        "The Facebook group URL. Group sub-page URLs such as /about work too.",
    ).optional(),
    group_id: z.string().describe(
        "The numeric Facebook group ID. Provide this instead of url if you already have it.",
    ).optional(),
});
