// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/threads/user/posts inputs. */
export const zQuery = z.object({
    handle: z.string().describe("Threads username"),
    trim: z.boolean().describe(
        "Set to true for a trimmed down version of the response",
    ).optional(),
});
