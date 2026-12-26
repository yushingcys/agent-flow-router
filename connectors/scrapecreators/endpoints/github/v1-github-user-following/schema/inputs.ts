// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/github/user/following inputs. */
export const zQuery = z.object({
    handle: z.string().describe("GitHub handle").optional(),
    url: z.string().describe("GitHub profile URL").optional(),
    cursor: z.number().describe(
        "Cursor from the previous response. Defaults to 1.",
    ).optional(),
});
