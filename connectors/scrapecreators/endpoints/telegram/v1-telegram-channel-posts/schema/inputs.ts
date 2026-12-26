// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/telegram/channel/posts inputs. */
export const zQuery = z.object({
    handle: z.string().describe(
        "Public Telegram handle, @handle, or t.me channel URL.",
    ),
    cache_max_age: z.enum(["1d", "3d", "7d", "14d", "30d"]).describe(
        'If we have a response in the cache that is this many days old or newer, return the cached response (0 credits, with "cached": true and a "cached_at" timestamp). Otherwise, scrape a live result (1 credit). [See the Caching page for details.](https://docs.scrapecreators.com/caching)',
    ).optional(),
    cursor: z.string().describe(
        "Numeric cursor returned by the previous page. Omit it for the latest posts.",
    ).optional(),
});
