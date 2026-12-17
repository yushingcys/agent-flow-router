import { z } from "zod";

/** GET /v1/youtube/video query parameters. */
export const zQuery = z.object({
    id: z.string().describe("YouTube video URL or video ID."),
});
