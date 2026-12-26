import { z } from "zod";
import {
    zEpisodeVersionOptions,
    zPage,
    zTranscriptOptions,
} from "../../../schema/common.ts";

/** GET /episodes/search */
export const zQueryParams = z.strictObject({
    query: z.string().min(1).describe(
        'Words must all appear. Supports AND, OR, NOT, "exact phrase", ' +
            '"near phrase"~5, (groups), -exclude and wild* endings.',
    ),
    search_fields: z.string().describe(
        "Comma-separated: transcription, title, description (default all).",
    ).optional(),
    category_ids: z.string().describe(
        "Comma-separated ct_ ids from podscan#categories.",
    ).optional(),
    podcast_ids: z.string().describe("Comma-separated pd_ ids.").optional(),
    since: z.string().describe(
        'Episodes after this time (default 1 year ago). Like "2026-07-03 ' +
            '15:44:25" (UTC).',
    ).optional(),
    before: z.string().describe(
        'Episodes before this time (default now). Like "2026-07-03 ' +
            '15:44:25" (UTC).',
    ).optional(),
    podcast_language: z.string().describe("Language code, like en or es.")
        .optional(),
    podcast_region: z.string().describe("Region code, like US or GB.")
        .optional(),
    min_duration: z.number().int().min(0).describe(
        "Shortest episode, in seconds.",
    ).optional(),
    max_duration: z.number().int().min(0).describe(
        "Longest episode, in seconds.",
    ).optional(),
    min_podcast_audience_size: z.number().int().min(0).describe(
        "Smallest podcast audience.",
    ).optional(),
    max_podcast_audience_size: z.number().int().min(0).describe(
        "Largest podcast audience.",
    ).optional(),
    has_guests: z.boolean().describe("Only episodes with (or without) guests.")
        .optional(),
    has_sponsors: z.boolean().describe(
        "Only episodes with (or without) sponsors.",
    ).optional(),
    show_only_fully_processed: z.boolean().describe(
        "Only episodes whose transcript and analysis are finished.",
    ).optional(),
    order_by: z.enum([
        "best_match",
        "created_at",
        "title",
        "posted_at",
        "podcast_rating",
    ]).describe("Sort field (default best_match).").optional(),
    order_dir: z.enum(["asc", "desc"]).describe(
        "Sort direction (default desc). Ignored for best_match.",
    ).optional(),
    per_page: z.number().int().min(1).max(50).describe(
        "Results per page (default 5, max 50).",
    ).optional(),
    page: zPage,
    ...zTranscriptOptions,
    ...zEpisodeVersionOptions,
});
