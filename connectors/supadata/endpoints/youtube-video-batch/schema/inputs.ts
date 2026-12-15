import { z } from "zod";

/** POST /v1/youtube/video/batch body schema. */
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
});
