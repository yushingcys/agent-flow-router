import { z } from "zod";
import {
    zExtras,
    zHighlights,
    zText,
} from "../../../schema/contents-options.ts";

/**
 * Inline contents options supported by Exa Lite search (`type: "lite"`).
 * Lite serves cached text/highlights at ~200 ms latency and rejects
 * `summary` and `subpages` with 400, so those fields are omitted here.
 */
export const zLiteContentsOptions = z.object({
    text: zText.optional(),
    highlights: zHighlights.optional(),
    extras: zExtras.optional(),
    maxAgeHours: z.number().int().optional(),
});

/**
 * Exa `/search/lite` request body — pins `type: "lite"` on `POST /search`.
 */
export const zExaSearchLiteBody = z.object({
    query: z.string().min(1).describe("Natural-language search query."),
    numResults: z.number().int().min(1).max(100).describe(
        "Number of results (1-100).",
    ).optional(),
    category: z.enum([
        "company",
        "research paper",
        "news",
        "personal site",
        "financial report",
        "people",
    ]).describe(
        "Data category to focus the search on. 'company' and 'people' do not support " +
            "published-date filters or excludeDomains.",
    ).optional(),
    includeDomains: z.array(z.string()).describe(
        "Restrict results to these domains.",
    ).optional(),
    excludeDomains: z.array(z.string()).describe(
        "Drop results from these domains.",
    ).optional(),
    startPublishedDate: z.iso.datetime().optional(),
    endPublishedDate: z.iso.datetime().optional(),
    userLocation: z.string().optional(),
    moderation: z.boolean().optional(),
    contents: zLiteContentsOptions.optional(),
});
