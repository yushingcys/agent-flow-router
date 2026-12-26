// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/snapchat/spotlight/comments inputs. */
export const zQuery = z.object({
    url: z.string().describe("Snapchat Spotlight URL."),
    cursor: z.string().describe("Pagination cursor from the previous response.")
        .optional(),
});
