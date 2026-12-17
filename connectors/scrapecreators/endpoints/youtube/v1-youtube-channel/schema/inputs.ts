// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/youtube/channel inputs. */
export const zQuery = z.object({
    channelId: z.string().describe(
        "YouTube channel ID. Can pass a channelId, handle or url",
    ).optional(),
    handle: z.string().describe(
        "YouTube channel handle. Can pass a channelId, handle or url",
    ).optional(),
    url: z.string().describe(
        "YouTube channel URL. Can pass a channelId, handle or url",
    ).optional(),
    cache_max_age: z.enum(["1d", "3d", "7d", "14d", "30d"]).describe(
        'If we have a response in the cache that is this many days old or newer, return the cached response (0 credits, with "cached": true and a "cached_at" timestamp). Otherwise, scrape a live result (1 credit). [See the Caching page for details.](https://docs.scrapecreators.com/caching)',
    ).optional(),
});
