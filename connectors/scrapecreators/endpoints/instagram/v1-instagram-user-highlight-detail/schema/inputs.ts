// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/instagram/user/highlight/detail inputs. */
export const zQuery = z.object({
    id: z.string().describe("The ID of the highlight to get details for")
        .optional(),
});
