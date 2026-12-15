// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/profile/events inputs. */
export const zQuery = z.object({
    url: z.string().describe("The URL of the public Facebook page"),
    cursor: z.string().describe("The cursor to paginate to get more events")
        .optional(),
});
