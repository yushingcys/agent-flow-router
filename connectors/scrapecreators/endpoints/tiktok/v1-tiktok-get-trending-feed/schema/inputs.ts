// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/get-trending-feed inputs. */
export const zQuery = z.object({
    region: z.string().describe(
        "Where you want the proxy to be. This doesn't mean that you will only see TikToks from this region, you will just see the content that isn't banned in that region.",
    ),
    trim: z.boolean().describe("Set to true to get a trimmed response.")
        .optional(),
});
