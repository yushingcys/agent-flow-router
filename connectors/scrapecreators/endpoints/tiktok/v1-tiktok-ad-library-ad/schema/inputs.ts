// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/ad-library/ad inputs. */
export const zQuery = z.object({
    ad_id: z.string().describe(
        "Creative Center Top Ads material ID or URL, or a public Ads Library ad ID or library.tiktok.com detail URL.",
    ),
});
