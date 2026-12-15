// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/video/comments inputs. */
export const zQuery = z.object({
    url: z.string().describe("TikTok video URL"),
    trim: z.boolean().describe("Set to true to get a trimmed response")
        .optional(),
    cursor: z.number().describe(
        "Cursor to get more comments. Get 'cursor' from previous response.",
    ).optional(),
});
