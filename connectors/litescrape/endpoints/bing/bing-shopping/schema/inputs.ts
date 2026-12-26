import { z } from "zod";

/** GET /bing/shopping query (https://litescrape.com/docs/bing-shopping, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zBingShoppingQuery = z.object({
    q: z.string().min(1).max(2048).describe("Product search query."),
    mkt: z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/).describe(
        "Language-country market code, such as en-US. Supply either mkt or cc.",
    ).optional(),
    cc: z.string().regex(/^[A-Za-z]{2}$/).describe(
        "Two-letter country code, such as us. Supply either cc or mkt.",
    ).optional(),
    efirst: z.number().int().min(0).max(9007199254740991).describe(
        "Shopping result offset.",
    ).optional(),
    filters: z.string().max(6000).describe(
        "Filter expression copied from a Bing Shopping URL.",
    ).optional(),
}).strict();
