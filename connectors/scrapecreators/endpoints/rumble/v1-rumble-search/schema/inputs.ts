// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/rumble/search inputs. */
export const zQuery = z.object({
    query: z.string().describe("Search query."),
    cursor: z.string().describe(
        "Cursor from the previous response. This is the next page number, like 2 or 3.",
    ).optional(),
});
