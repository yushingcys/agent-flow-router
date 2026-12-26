import { z } from "zod";
import {
    zEpisodeVersionOptions,
    zPage,
    zPodcastId,
    zTranscriptOptions,
} from "../../../schema/common.ts";

/** GET /podcasts/{podcast}/episodes */
export const zPathParams = z.strictObject({
    podcast: zPodcastId,
});

export const zQueryParams = z.strictObject({
    since: z.string().describe(
        'Episodes after this time (default 1 year ago). Like "2026-07-03 ' +
            '15:44:25" (UTC).',
    ).optional(),
    before: z.string().describe(
        'Episodes before this time (default now). Like "2026-07-03 ' +
            '15:44:25" (UTC).',
    ).optional(),
    title_contains: z.string().describe("Title contains this text, any case.")
        .optional(),
    title_excludes: z.string().describe(
        "Title does not contain this text, any case.",
    ).optional(),
    has_guests: z.boolean().describe("Only episodes with (or without) guests.")
        .optional(),
    has_sponsors: z.boolean().describe(
        "Only episodes with (or without) sponsors.",
    ).optional(),
    show_only_fully_processed: z.boolean().describe(
        "Only episodes whose transcript and analysis are finished.",
    ).optional(),
    order_by: z.enum(["posted_at", "created_at", "title", "podcast_rating"])
        .describe("Sort field.").optional(),
    order_dir: z.enum(["asc", "desc"]).describe("Sort direction.").optional(),
    per_page: z.number().int().min(1).max(250).describe(
        "Results per page (default 25, max 250).",
    ).optional(),
    page: zPage,
    ...zTranscriptOptions,
    ...zEpisodeVersionOptions,
});
