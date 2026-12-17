// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/user/showcase inputs. */
export const zQuery = z.object({
    handle: z.string().describe("The handle of the user"),
    region: z.string().describe(
        "Region to put the proxy in. Non-US TikTok Shop regions are not reliable right now and may return limited or inconsistent showcase data. Sorry for the inconvenience.",
    ).optional(),
    cursor: z.string().describe("The cursor to the next page of products")
        .optional(),
});
