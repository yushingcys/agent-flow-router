// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/shop/products inputs. */
export const zQuery = z.object({
    url: z.string().describe("The TikTok Shop store URL."),
    sort_by: z.enum(["top", "new_releases"]).describe(
        "Sort products by best-selling items (`top`) or newest products (`new_releases`). Defaults to `top`.",
    ).optional(),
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
        "Region to get shop products from. Defaults to US if not provided. Non-US regions are not reliable right now and may return `not_found` or limited catalog data even when the shop appears in search. Sorry for the inconvenience.",
    ).optional(),
    cursor: z.string().describe(
        "Cursor parameter from the previous response to retrieve the next page of products. Omit for the first page.",
    ).optional(),
});
