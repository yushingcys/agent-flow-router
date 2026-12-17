// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/instagram/post inputs. */
export const zQuery = z.object({
    url: z.string().describe("Instagram post or reel URL"),
    region: z.string().describe("2 letter country code to set the proxy in")
        .optional(),
    trim: z.boolean().describe("Set to true to get a trimmed response")
        .optional(),
    download_media: z.boolean().describe(
        "Set to true to download the video/images and get back permanent Supabase URLs. Costs 10 credits if media is found, 1 credit otherwise.",
    ).optional(),
    include_play_count: z.boolean().describe(
        "Set to false to omit `video_play_count` and skip its additional fetch for a faster response. Defaults to true.",
    ).optional(),
    cache_max_age: z.enum(["1d", "3d", "7d", "14d", "30d"]).describe(
        'If we have a response in the cache that is this many days old or newer, return the cached response (0 credits, with "cached": true and a "cached_at" timestamp). Otherwise, scrape a live result (1 credit). [See the Caching page for details.](https://docs.scrapecreators.com/caching)',
    ).optional(),
});
