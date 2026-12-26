import { z } from "zod";

/** POST /google/shopping/merchant-urls body (https://litescrape.com/docs/google-shopping-merchant-urls, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zGoogleShoppingMerchantUrlsBody = z.object({
    products: z.array(
        z.object({
            headline_offer_docid: z.string().regex(/^[0-9]{1,20}$/).describe(
                "Exact offer ID from Shopping Search; required.",
            ),
            merchant: z.string().min(1).max(200).describe(
                "Copy source from Shopping Search; required for grouping offer lookups.",
            ),
            gpcid: z.string().regex(/^[0-9]{1,20}$/).describe(
                "Optional product ID for correlation; not used for lookup.",
            ).optional(),
        }).strict(),
    ).min(1).max(100).describe(
        "Headline offers from Shopping Search, each with its merchant and headline_offer_docid.",
    ),
    gl: z.string().regex(/^[a-zA-Z]{2}$/).describe(
        "Country code used in the original Shopping Search. Default 'us'.",
    ).optional(),
    hl: z.string().regex(/^[a-zA-Z]{2,3}(?:-[a-zA-Z]{2,4})?$/).describe(
        "Language code used in the original Shopping Search. Default 'en'.",
    ).optional(),
}).strict();
