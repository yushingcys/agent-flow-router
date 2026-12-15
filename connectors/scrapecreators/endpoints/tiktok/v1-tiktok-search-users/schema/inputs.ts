// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/search/users inputs. */
export const zQuery = z.object({
    query: z.string().describe("Search query for users"),
    trim: z.boolean().describe("Set to true to get a trimmed response")
        .optional(),
    cursor: z.number().describe(
        "Cursor to get more users. Get 'cursor' from previous response.",
    ).optional(),
});
