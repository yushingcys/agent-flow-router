// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { z } from "zod";

/** GET /v1/tiktok/product inputs. */
export const zQuery = z.object({
    url: z.string().describe("The URL of the product to get details for."),
    region: z.string().describe(
        "Region for the product details request. US is the reliable region right now; non-US regions should not be considered reliable and may return `bad_request` or missing product data. Sorry for the inconvenience.",
    ).optional(),
});
