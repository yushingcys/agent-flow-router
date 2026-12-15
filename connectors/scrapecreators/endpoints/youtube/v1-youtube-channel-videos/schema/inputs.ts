// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/youtube/channel-videos inputs. */
export const zQuery = z.object({
    channelId: z.string().describe("YouTube channel ID").optional(),
    handle: z.string().describe("YouTube channel handle").optional(),
    sort: z.enum(["latest", "popular"]).describe("Sort by latest or popular")
        .optional(),
    includeExtras: z.string().describe(
        "This will get you the like + comment count and the description. To get the full details of the video, use the /v1/youtube/video endpoint. Honestly, if you use this param, the error rate is higher. We might deprecate this param in the future.",
    ).optional(),
    continuationToken: z.string().describe(
        "Continuation token to get more videos. Get 'continuationToken' from previous response.",
    ).optional(),
});
