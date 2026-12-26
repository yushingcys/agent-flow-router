import { z } from "zod";
import { zContentsOptions } from "../../../schema/contents-options.ts";

/**
 * Exa `/search/deep` request body — pins `type: "deep"` on `POST /search`.
 */
export const zExaSearchDeepBody = z.object({
    query: z.string().min(1).describe(
        "Natural-language research question or search query.",
    ),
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
    systemPrompt: z.string().describe(
        "Instructions steering synthesis when outputSchema is provided.",
    ).optional(),
    outputSchema: z.record(z.string(), z.any()).describe(
        "JSON Schema for synthesized structured output across gathered sources.",
    ).optional(),
    additionalQueries: z.array(z.string()).describe(
        "Additional sub-queries to include alongside Exa's automatic query expansion.",
    ).optional(),
    contents: zContentsOptions.optional(),
});
