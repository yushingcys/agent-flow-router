import { z } from "zod";

/** POST /v1/youtube/transcript/batch body schema. */
export const zBody = z.object({
    videoIds: z.array(z.string()).describe(
        "Array of YouTube video IDs or URLs.",
    ).optional(),
    playlistId: z.string().describe("YouTube playlist URL or ID.").optional(),
    channelId: z.string().describe("YouTube channel URL, handle, or ID.")
        .optional(),
    limit: z.number().min(1).max(5000).describe(
        "Maximum number of videos to process when using playlistId or channelId.",
    ).optional(),
    lang: z.string().describe("Preferred ISO 639-1 transcript language code.")
        .optional(),
    text: z.boolean().describe(
        "When true, returns plain text transcripts instead of chunks.",
    ).optional(),
});
