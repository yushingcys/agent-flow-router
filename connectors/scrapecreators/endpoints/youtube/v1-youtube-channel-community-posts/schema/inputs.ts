// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/youtube/channel/community-posts inputs. */
export const zQuery = z.object({
    channelId: z.string().describe("YouTube channel ID").optional(),
    handle: z.string().describe("YouTube channel handle").optional(),
    continuationToken: z.string().describe(
        "Continuation token to get more community posts. Get 'continuationToken' from previous response.",
    ).optional(),
});
