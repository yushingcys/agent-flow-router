import { z } from "zod";

/** Fragments shared by several Podscan endpoints - podscan.fm/docs/rest-api
 *  (OpenAPI 1.0.0, snapshot of 2026-12-20). */
const id = (prefix: string, what: string) =>
    z.string().min(1).describe(`${what} id, like ${prefix}_xxx.`);

export const zPodcastId = id("pd", "Podcast");
export const zEpisodeId = id("ep", "Episode");
export const zEntityId = id("en", "Person or organization");
export const zSponsorId = id("en", "Sponsor");
export const zPublisherId = id("pb", "Publisher");
export const zTopicId = z.string().min(1).describe(
    "Topic id from podscan#topics/search.",
);
export const zCompanyId = z.string().min(1).describe(
    "Company id from podscan#companies.",
);

export const zChartPlatform = z.enum(["apple", "spotify"]).describe(
    "Chart platform.",
);
export const zCountryCode = z.string().regex(/^[A-Za-z]{2}$/).describe(
    "2-letter country code, like us or gb.",
);
export const zChartCategory = z.string().min(1).describe(
    "Chart category slug for that platform and country.",
);

export const zEntityRole = z.enum(["host", "guest", "sponsor"]);

export const zPage = z.number().int().min(1).describe(
    "Page number (default 1).",
).optional();

export const zTranscriptFormatter = z.enum([
    "paragraph",
    "paragraph_no_timestamps",
    "plain_text",
    "speaker_segments",
]);

/** What an episode payload carries. Podscan sends the transcript unless it
 *  is told not to. */
export const zTranscriptOptions = {
    exclude_transcript: z.boolean().describe(
        "true leaves the transcript out: much faster and far smaller " +
            "(default false).",
    ).optional(),
    transcript_formatter: zTranscriptFormatter.describe(
        "Transcript layout. plain_text is prose without timestamps or " +
            "speakers. Omit for the original lines.",
    ).optional(),
    remove_timestamps: z.boolean().describe(
        "Drop timestamps from the transcript (default false).",
    ).optional(),
    remove_speaker_labels: z.boolean().describe(
        "Drop speaker labels from the transcript (default false).",
    ).optional(),
    word_level_timestamps: z.boolean().describe(
        "Add word timings (default false). Makes the response much larger.",
    ).optional(),
    show_full_podcast: z.boolean().describe(
        "Add the full podcast record to each episode (default false).",
    ).optional(),
};

export const zEpisodeVersionOptions = {
    include_processing_status: z.boolean().describe(
        "Add processing status and transcript coverage (default false).",
    ).optional(),
    include_transcript_version: z.boolean().describe(
        "Add the transcript version, hash and time (default false).",
    ).optional(),
};
