// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/user/audience inputs. */
export const zQuery = z.object({
    handle: z.string().describe("TikTok handle"),
});
