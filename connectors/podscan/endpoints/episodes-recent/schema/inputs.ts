import { z } from "zod";
import {
    zEpisodeVersionOptions,
    zTranscriptOptions,
} from "../../../schema/common.ts";

/** GET /episodes/recent */
export const zQueryParams = z.strictObject({
    limit: z.number().int().min(1).describe("How many episodes to return.")
        .optional(),
    category_ids: z.string().describe(
        "Comma-separated ct_ ids from podscan#categories.",
    ).optional(),
    podcast_ids: z.string().describe("Comma-separated pd_ ids.").optional(),
    since: z.string().describe(
        'Episodes after this time (default 7 days ago). Like "2026-07-03 ' +
            '15:44:25" (UTC).',
    ).optional(),
    before: z.string().describe(
        'Episodes before this time (default now). Like "2026-07-03 ' +
            '15:44:25" (UTC).',
    ).optional(),
    podcast_language: z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/).describe(
        "Language code, like en or es-MX.",
    ).optional(),
    has_guests: z.boolean().describe("Only episodes with (or without) guests.")
        .optional(),
    has_sponsors: z.boolean().describe(
        "Only episodes with (or without) sponsors.",
    ).optional(),
    show_only_fully_processed: z.boolean().describe(
        "Only episodes whose transcript and analysis are finished.",
    ).optional(),
    ...zTranscriptOptions,
    ...zEpisodeVersionOptions,
});
