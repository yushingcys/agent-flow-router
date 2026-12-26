import { z } from "zod";

/** GET /bing/autocomplete query (https://litescrape.com/docs/bing-autocomplete, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zBingAutocompleteQuery = z.object({
    q: z.string().min(1).max(100).describe(
        "Partial Bing search query to complete.",
    ),
    mkt: z.string().regex(/^[A-Za-z]{2}-[A-Za-z]{2}$/).describe(
        "Bing language-country market, such as en-US or de-DE. Cannot be combined with cc. Without mkt or cc, local suggestions can name a location you did not choose.",
    ).optional(),
    cc: z.string().regex(/^[A-Za-z]{2}$/).describe(
        "Two-letter country code, such as US or FR. Cannot be combined with mkt.",
    ).optional(),
}).strict();
