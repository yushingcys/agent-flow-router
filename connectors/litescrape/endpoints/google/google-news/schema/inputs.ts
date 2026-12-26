import { z } from "zod";

/** GET /google/news query (https://litescrape.com/docs/google-news, OpenAPI read 2026-12-25).
 *  Optionality only; the `timeout` budget is left to the engine. */
export const zGoogleNewsQuery = z.object({
    q: z.string().min(1).max(500).describe(
        "Google News search query; quoted phrases and site: filters are supported.",
    ),
    hl: z.string().regex(/^[a-z]{2,3}(?:-[A-Za-z]{2,4})?$/).describe(
        "News language, such as en-US or en-GB. Default 'en-US'.",
    ).optional(),
    gl: z.string().regex(/^[A-Z]{2}$/).describe(
        "Two-letter country code in uppercase. Default 'US'.",
    ).optional(),
    limit: z.number().int().min(1).max(100).describe(
        "Maximum articles to return. Default 20.",
    ).optional(),
}).strict();
