import { z } from "zod";

/** POST /v1/shopping/search body - docs.parallel.ai public-openapi.json
 *  (read 2026-12-22). */
export const zParallelShoppingBody = z.looseObject({
    search_queries: z.array(z.string().min(1).max(200)).min(1).max(5).describe(
        "Product queries: a model name, or a product type with its " +
            "attributes. At most 5.",
    ),
    objective: z.string().max(5000).describe(
        "The products you want, in plain language.",
    ).optional(),
    min_price: z.number().min(0).describe(
        "Lowest price, in the market's currency.",
    ).optional(),
    max_price: z.number().min(0).describe(
        "Highest price, in the market's currency.",
    ).optional(),
    condition: z.enum(["new", "used", "refurbished", "any"]).describe(
        "Product condition (vendor default 'new'). For used or refurbished, " +
            "say it in the queries too.",
    ).optional(),
    advanced_settings: z.looseObject({
        max_results: z.number().int().min(1).max(40).describe(
            "Results to return (vendor default 20). Does not change the price.",
        ).optional(),
        location: z.string().length(2).describe(
            "ISO 3166-1 alpha-2 country of the shopper. Sets the stores and " +
                "the currency (vendor default 'us').",
        ).optional(),
    }).describe("Market and result count.").optional(),
});
