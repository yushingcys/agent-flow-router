// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/profile inputs. */
export const zQuery = z.object({
    url: z.string().describe("Facebook profile URL"),
    get_business_hours: z.string().describe("Get the business's hours")
        .optional(),
    include_gated_profile: z.string().describe(
        "When true, returns limited public fields for gated or age-restricted profiles. Ignored for normal public profiles — those still return the full response.",
    ).optional(),
    cache_max_age: z.enum(["1d", "3d", "7d", "14d", "30d"]).describe(
        'If we have a response in the cache that is this many days old or newer, return the cached response (0 credits, with "cached": true and a "cached_at" timestamp). Otherwise, scrape a live result (1 credit). [See the Caching page for details.](https://docs.scrapecreators.com/caching)',
    ).optional(),
});
