// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/twitter/user-tweets inputs. */
export const zQuery = z.object({
    handle: z.string().describe("Twitter handle"),
    trim: z.boolean().describe(
        "Set to true for a trimmed down version of the response",
    ).optional(),
});
