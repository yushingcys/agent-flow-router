// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/reddit/profile inputs. */
export const zQuery = z.object({
    url: z.string().describe(
        "A Reddit user profile URL. Both /user/ and /u/ links are accepted.",
    ),
});
