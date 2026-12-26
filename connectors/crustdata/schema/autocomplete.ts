import { z } from "zod";

/**
 * Shared request body for Crustdata v2 filter-value autocomplete endpoints:
 * `/company/search/autocomplete`, `/person/search/autocomplete`, and
 * `/job/search/autocomplete` (`x-api-version: 2025-11-01`).
 */
export const zAutocompleteBody = z.strictObject({
    field: z.string().min(1).describe(
        "Dataset filter field name to suggest valid values for (e.g. " +
            "'basic_info.industries', 'current_employers.title', 'job_details.category').",
    ),
    query: z.string().describe(
        "Partial text string to match against indexed values. Pass an empty " +
            "string ('') to list top values sorted by frequency.",
    ),
    limit: z.number().int().min(1).max(100).describe(
        "Maximum number of suggestions to return (1-100, default 20).",
    ).optional(),
});
