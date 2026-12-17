import { z } from "zod";

/** GET /v1/youtube/channel/videos query parameters. */
export const zQuery = z.object({
    id: z.string().describe("YouTube channel URL, handle, or channel ID."),
    limit: z.number().min(1).max(5000).describe(
        "Maximum number of video IDs to return (default 30, max 5000).",
    ).optional(),
    type: z.enum(["all", "video", "short", "live"]).describe(
        "Filter by video type: all, video, short, or live.",
    ).optional(),
});
