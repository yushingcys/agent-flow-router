import { z } from "zod";

/** GET /facebook/marketplace-item query (https://litescrape.com/docs/facebook-marketplace-item, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zFacebookMarketplaceItemQuery = z.object({
    listing_id: z.string().regex(/^[1-9][0-9]{0,19}$/).describe(
        "Numeric ID from the Marketplace item URL. Copy the number after /marketplace/item/ or use an ID from Marketplace Browse. Only live public Marketplace listings are supported. Group-only listings are excluded. The creation time is in Unix seconds.",
    ),
}).strict();
