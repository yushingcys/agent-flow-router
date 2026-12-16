import { z } from "zod";

/** `GET /v2/search/{name}` path and query parameters (docs.brandfetch.com). */
export const zBrandSearchPathParams = z.strictObject({
    name: z.string().min(1).describe(
        "Brand or company name search query, e.g. 'stripe' or 'figma'.",
    ),
});

export const zBrandSearchQueryParams = z.strictObject({
    c: z.string().min(1).optional().describe(
        "Optional Brandfetch public Client ID when required by Brand Search API configuration.",
    ),
});
