// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/pinterest/search inputs. */
export const zQuery = z.object({
    query: z.string().describe("Search query"),
    trim: z.boolean().describe(
        "Set to true for a trimmed down version of the response",
    ).optional(),
    cursor: z.string().describe("Cursor").optional(),
});
