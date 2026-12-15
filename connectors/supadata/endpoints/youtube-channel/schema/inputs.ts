import { z } from "zod";

/** GET /v1/youtube/channel query parameters. */
export const zQuery = z.object({
    id: z.string().describe("YouTube channel URL, handle, or channel ID."),
});
