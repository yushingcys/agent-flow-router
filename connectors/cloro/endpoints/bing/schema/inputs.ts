import { z } from "zod";
import { zCountry } from "../../../schema/common.ts";

/** cloro POST /v1/monitor/bing request body (OpenAPI mirror). */
export const zBingBody = z.strictObject({
    query: z.string().min(1).max(3500).describe(
        "The Bing search query, at most 3,500 characters after URL " +
            "encoding (fewer for non-Latin scripts). It cannot start with " +
            "the ip: operator.",
    ),
    country: zCountry,
    pages: z.number().int().min(1).max(10).optional().describe(
        "Result pages to scrape (1-10). Default 1. Each page after the " +
            "first adds 2 credits.",
    ),
    first: z.number().int().min(1).optional().describe(
        "The result to start at, as in Bing's own first parameter. Default " +
            "1. Bing shows its AI summary on the first page only.",
    ),
    include: z.strictObject({
        html: z.boolean().optional().describe(
            "Include a URL to the full HTML of the results page.",
        ),
        aioverview: z.union([
            z.boolean(),
            z.strictObject({
                markdown: z.boolean().optional().describe(
                    "Include the AI summary as markdown too.",
                ),
            }),
        ]).optional().describe(
            "Include Bing's AI summary. Adds 2 credits, also when Bing " +
                "shows none.",
        ),
    }).optional(),
});
