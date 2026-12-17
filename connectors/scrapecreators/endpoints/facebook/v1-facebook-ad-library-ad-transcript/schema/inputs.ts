// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/facebook/adLibrary/ad/transcript inputs. */
export const zQuery = z.object({
    id: z.string().describe("Facebook Ad Id").optional(),
    url: z.string().describe("Facebook Ad URL").optional(),
    allow_long_transcription: z.boolean().describe(
        "Paid opt-in, enabled only by the literal query value 'true' (allow_long_transcription=true). Defaults to false when omitted; other values do not enable paid mode. By default, successful AI transcription of videos up to 120 seconds (two minutes, inclusive) costs a flat 1 credit per request. Over 1...",
    ).optional(),
    cache_max_age: z.enum(["1d", "3d", "7d", "14d", "30d"]).describe(
        'If we have a response in the cache that is this many days old or newer, return the cached response (0 credits, with "cached": true and a "cached_at" timestamp). Otherwise, scrape a live result (Returned native captions cost 1 credit, even for long videos with the paid flag. By default, successful...',
    ).optional(),
});
