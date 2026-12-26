import { z } from "zod";
import {
    zEpisodeId,
    zEpisodeVersionOptions,
    zTranscriptOptions,
} from "../../../schema/common.ts";

/** POST /episodes/bulk */
export const zQueryParams = z.strictObject({
    ...zTranscriptOptions,
    ...zEpisodeVersionOptions,
});

export const zBody = z.strictObject({
    episode_ids: z.array(zEpisodeId).min(1).max(250).describe(
        "Up to 250 episode ids, or 25 with word_level_timestamps.",
    ),
});
