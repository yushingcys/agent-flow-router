// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/youtube/video/comments inputs. */
export const zQuery = z.object({
    url: z.string().describe("YouTube video URL"),
    order: z.enum(["top", "newest"]).describe("Order of comments").optional(),
    continuationToken: z.string().describe(
        "Continuation token to get more comments. Get 'continuationToken' from previous response.",
    ).optional(),
});
