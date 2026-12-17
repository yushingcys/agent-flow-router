// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/shop/product/reviews inputs. */
export const zQuery = z.object({
    url: z.string().describe(
        "The URL of the product (required if product_id is not provided)",
    ).optional(),
    product_id: z.string().describe(
        "The ID of the product (required if url is not provided)",
    ).optional(),
    region: z.string().describe(
        "The region of the product. US is the reliable region right now; non-US regions should not be considered reliable and may return limited or inconsistent review data. Sorry for the inconvenience.",
    ).optional(),
    page: z.number().describe("The page number of the reviews").optional(),
});
