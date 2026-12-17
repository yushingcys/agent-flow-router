// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v2/tiktok/video inputs. */
export const zQuery = z.object({
    url: z.string().describe("TikTok video or photo/slideshow URL"),
    region: z.string().describe(
        "Two-letter country code passed to the primary post source. Defaults to US. Try the creator's country if a post is unavailable. This does not guarantee a matching browser/proxy country or complete retrieval; the fallback source does not receive this parameter.",
    ).optional(),
    get_transcript: z.boolean().describe(
        "Native captions are opt-in via get_transcript=true and are included in the existing base endpoint price. This detail endpoint does not use AI transcription or an AI fallback; missing captions return no transcript. For AI fallback, use /v1/tiktok/video/transcript.",
    ).optional(),
    trim: z.boolean().describe("Set to true to get a trimmed response")
        .optional(),
    download_media: z.boolean().describe(
        "Set to true to download the video/images and get back permanent Supabase URLs. Costs 10 credits if media is found, 1 credit otherwise.",
    ).optional(),
    cache_max_age: z.enum(["1d", "3d", "7d", "14d", "30d"]).describe(
        'If we have a response in the cache that is this many days old or newer, return the cached response (0 credits, with "cached": true and a "cached_at" timestamp). Otherwise, scrape a live result (1 credit). [See the Caching page for details.](https://docs.scrapecreators.com/caching)',
    ).optional(),
});
