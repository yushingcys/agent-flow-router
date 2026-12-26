import { z } from "zod";
import {
    zPage,
    zTopicId,
    zTranscriptFormatter,
} from "../../../schema/common.ts";

/** GET /topics/{topicId}/episodes */
export const zPathParams = z.strictObject({
    topicId: zTopicId,
});

export const zQueryParams = z.strictObject({
    since: z.string().describe("Episodes at or after this ISO 8601 time.")
        .optional(),
    before: z.string().describe("Episodes at or before this ISO 8601 time.")
        .optional(),
    podcast_has_guests: z.boolean().describe(
        "Only podcasts with (or without) guests.",
    ).optional(),
    podcast_has_sponsors: z.boolean().describe(
        "Only podcasts with (or without) sponsors.",
    ).optional(),
    podcast_audience_min: z.number().int().min(0).describe(
        "Smallest podcast audience.",
    ).optional(),
    podcast_audience_max: z.number().int().min(0).describe(
        "Largest podcast audience.",
    ).optional(),
    word_level_timestamps: z.boolean().describe(
        "Add word timings (default false). Makes the response much larger.",
    ).optional(),
    remove_timestamps: z.boolean().describe(
        "Drop timestamps from the transcript.",
    ).optional(),
    remove_speaker_labels: z.boolean().describe(
        "Drop speaker labels from the transcript.",
    ).optional(),
    transcript_formatter: zTranscriptFormatter.describe("Transcript layout.")
        .optional(),
    show_full_podcast: z.boolean().describe(
        "Add the full podcast record (default false).",
    ).optional(),
    per_page: z.number().int().min(1).max(50).describe(
        "Results per page (default 25, max 50).",
    ).optional(),
    page: zPage,
});
