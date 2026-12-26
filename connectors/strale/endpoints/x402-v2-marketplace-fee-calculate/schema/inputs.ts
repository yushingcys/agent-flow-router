import { z } from "zod";

/** Strale `marketplace-fee-calculate` inputs (catalog input_schema, read 2026-12-25). */
export const zBody = z.object({
    category: z.string().describe(
        "Kind of goods, such as books, electronics, jewelry or watches. Amazon and eBay have rates per category",
    ).optional(),
    currency: z.string().describe(
        "USD only. The fees are those of the US marketplaces",
    ).optional(),
    marketplace: z.string().describe("amazon/ebay/etsy/shopify"),
    sale_price: z.number().describe("Price in US dollars"),
});
