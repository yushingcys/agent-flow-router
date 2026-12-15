import { z } from "zod";

/** GET /v1/youtube/playlist query parameters. */
export const zQuery = z.object({
    id: z.string().describe("YouTube playlist URL or playlist ID."),
});
