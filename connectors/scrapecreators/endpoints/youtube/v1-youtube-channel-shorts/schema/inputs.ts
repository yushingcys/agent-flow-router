// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/youtube/channel/shorts inputs. */
export const zQuery = z.object({
    handle: z.string().describe("Can pass channelId or handle").optional(),
    channelId: z.string().describe("Can pass channelId or handle").optional(),
    sort: z.enum(["newest", "popular"]).describe("Sort by newest or popular")
        .optional(),
    continuationToken: z.string().describe(
        "Continuation token to get more videos. Get 'continuationToken' from previous response.",
    ).optional(),
});
