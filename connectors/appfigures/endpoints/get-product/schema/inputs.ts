import { z } from "zod";

/** `GET /v2/products/{id}` path & query parameters (docs.appfigures.com/api/reference/v2/products). */
export const zProductPathParams = z.strictObject({
    id: z.string().regex(/^[0-9]+$/).describe(
        "Appfigures numeric product ID (from `appfigures#products/search/{term}`), e.g. '40749212101'.",
    ),
});

export const zProductQueryParams = z.strictObject({
    meta: z.boolean().optional().describe(
        "When true, include extended store metadata (description, screenshots, release notes).",
    ),
});
