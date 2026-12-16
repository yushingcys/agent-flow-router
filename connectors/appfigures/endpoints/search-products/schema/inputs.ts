import { z } from "zod";

/** `GET /v2/products/search/{term}` path & query parameters (docs.appfigures.com/api/reference/v2/products). */
export const zSearchProductsPathParams = z.strictObject({
    term: z.string().min(1).describe(
        "Search query: app name, developer name, or bundle identifier, e.g. 'duolingo' or 'notion'.",
    ),
});

export const zSearchProductsQueryParams = z.strictObject({
    filter: z.enum([
        "ios",
        "google_play",
        "mac",
        "amazon",
        "windows",
        "apple_tv",
    ]).optional().describe(
        "Restrict results to a specific store (e.g. 'ios', 'google_play').",
    ),
    page: z.number().int().min(1).optional().describe(
        "1-based result page number.",
    ),
    count: z.number().int().min(1).max(500).optional().describe(
        "Number of products per page (1-500, default 25).",
    ),
    meta: z.boolean().optional().describe(
        "When true, include extended metadata (descriptions, screenshots, localized store details).",
    ),
});
