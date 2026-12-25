// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/find-creator-emails inputs. */
export const zQuery = z.object({
    platform: z.enum([
        "instagram",
        "tiktok",
        "youtube",
        "x",
        "twitter",
        "facebook",
    ]).describe("Source social platform"),
    handle: z.string().describe(
        "Creator handle without a profile URL. A leading @ is optional.",
    ),
    cache_max_age: z.enum(["1d", "3d", "7d", "14d", "30d"]).describe(
        'If we have a response in the cache that is this many days old or newer, return the cached response (0 credits, with "cached": true and a "cached_at" timestamp). Otherwise, scrape a live result (1 credit with no emails; 10 credits with any email (live lookups)). [See the Caching page for details.]...',
    ).optional(),
});
