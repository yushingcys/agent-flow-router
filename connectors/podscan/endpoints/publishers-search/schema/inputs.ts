import { z } from "zod";
import { zPage } from "../../../schema/common.ts";

/** GET /publishers/search */
export const zQueryParams = z.strictObject({
    query: z.string().describe(
        'Words must all appear. Supports AND, OR, NOT, "exact phrase", ' +
            '"near phrase"~5, (groups), -exclude and wild* endings.',
    ).optional(),
    search_fields: z.string().describe(
        "Comma-separated: name, description (default both).",
    ).optional(),
    verified: z.boolean().describe("Only verified (or unverified) publishers.")
        .optional(),
    min_podcasts: z.number().int().min(0).describe("Fewest podcasts.")
        .optional(),
    max_podcasts: z.number().int().min(0).describe("Most podcasts.").optional(),
    min_audience: z.number().int().min(0).describe("Smallest total audience.")
        .optional(),
    max_audience: z.number().int().min(0).describe("Largest total audience.")
        .optional(),
    min_episodes: z.number().int().min(0).describe("Fewest episodes.")
        .optional(),
    max_episodes: z.number().int().min(0).describe("Most episodes.").optional(),
    order_by: z.enum([
        "best_match",
        "name",
        "podcast_count",
        "total_audience",
        "total_episodes",
        "verified",
    ]).describe("Sort field.").optional(),
    order_dir: z.enum(["asc", "desc"]).describe(
        "Sort direction (default desc).",
    ).optional(),
    per_page: z.number().int().min(1).max(100).describe(
        "Results per page (default 25, max 100).",
    ).optional(),
    page: zPage,
});
