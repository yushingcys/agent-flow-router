import { z } from "zod";

/** GET /v1/youtube/playlist/videos query parameters. */
export const zQuery = z.object({
    id: z.string().describe("YouTube playlist URL or playlist ID."),
    limit: z.number().min(1).max(5000).describe(
        "Maximum number of video IDs to return (default 100, max 5000).",
    ).optional(),
});
