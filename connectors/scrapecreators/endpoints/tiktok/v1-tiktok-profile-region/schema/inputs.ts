// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/profile/region inputs. */
export const zQuery = z.object({
    handle: z.string().describe("TikTok handle"),
});
