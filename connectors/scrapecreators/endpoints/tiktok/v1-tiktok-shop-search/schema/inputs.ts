// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/shop/search inputs. */
export const zQuery = z.object({
    query: z.string().describe("Term you want to search for"),
    region: z.enum([
        "US",
        "GB",
        "DE",
        "FR",
        "IT",
        "ID",
        "MY",
        "MX",
        "PH",
        "SG",
        "ES",
        "TH",
        "VN",
        "BR",
        "JP",
        "IE",
    ]).describe(
        "Region to search shop products in. Non-US TikTok Shop regions are not reliable right now and may return limited or inconsistent results. Sorry for the inconvenience.",
    ).optional(),
    page: z.number().describe("Page number to retrieve").optional(),
});
