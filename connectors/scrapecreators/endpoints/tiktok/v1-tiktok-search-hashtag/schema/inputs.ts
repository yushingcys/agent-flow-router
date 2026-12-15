// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/search/hashtag inputs. */
export const zQuery = z.object({
    hashtag: z.string().describe("Hashtag to search for (without #)"),
    region: z.string().describe(
        "Region the proxy will be set to. Note: this isn't going to grab you all tiktoks from this region, you're just setting the proxy there.",
    ).optional(),
    trim: z.boolean().describe("Set to true to get a trimmed response")
        .optional(),
    cursor: z.number().describe(
        "Cursor to get more videos. Get 'cursor' from previous response.",
    ).optional(),
});
