import { z } from "zod";
import { zEpisodeId } from "../../../schema/common.ts";

/** GET /episodes/{episode}/transcript/download */
export const zPathParams = z.strictObject({
    episode: zEpisodeId,
});

export const zQueryParams = z.strictObject({
    format: z.enum(["txt", "srt", "vtt"]).describe("File format (default txt).")
        .optional(),
});
