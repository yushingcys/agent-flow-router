// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/collection/videos inputs. */
export const zQuery = z.object({
    url: z.string().describe("Public TikTok collection URL"),
    cursor: z.string().describe(
        "Cursor to get more videos. Use max_cursor from the previous response.",
    ).optional(),
});
