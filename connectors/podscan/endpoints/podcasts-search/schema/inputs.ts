import { z } from "zod";
import { zPage } from "../../../schema/common.ts";

/** GET /podcasts/search */
export const zQueryParams = z.strictObject({
    query: z.string().min(1).describe(
        'Words must all appear. Supports AND, OR, NOT, "exact phrase", ' +
            '"near phrase"~5, (groups), -exclude and wild* endings.',
    ),
    category_ids: z.string().describe(
        "Comma-separated ct_ ids from podscan#categories.",
    ).optional(),
    search_fields: z.string().describe(
        "Comma-separated: name, description, website, publisher_name " +
            "(default all).",
    ).optional(),
    language: z.string().describe("Language code, like en or es.").optional(),
    region: z.string().describe("Region code, like US or GB.").optional(),
    min_audience_size: z.number().int().min(0).describe(
        "Smallest audience size.",
    ).optional(),
    max_audience_size: z.number().int().min(0).describe(
        "Largest audience size.",
    ).optional(),
    min_episode_count: z.number().int().min(0).describe("Fewest episodes.")
        .optional(),
    max_episode_count: z.number().int().min(0).describe("Most episodes.")
        .optional(),
    min_last_episode_posted_at: z.string().describe(
        "Latest episode on or after this date, like 2026-01-01.",
    ).optional(),
    max_last_episode_posted_at: z.string().describe(
        "Latest episode on or before this date.",
    ).optional(),
    has_guests: z.boolean().describe("Only shows with (or without) guests.")
        .optional(),
    has_sponsors: z.boolean().describe("Only shows with (or without) sponsors.")
        .optional(),
    order_by: z.enum([
        "best_match",
        "name",
        "created_at",
        "episode_count",
        "rating",
        "audience_size",
        "last_posted_at",
    ]).describe("Sort field.").optional(),
    order_dir: z.enum(["asc", "desc"]).describe("Sort direction.").optional(),
    per_page: z.number().int().min(1).max(50).describe(
        "Results per page (default 5, max 50).",
    ).optional(),
    page: zPage,
});
