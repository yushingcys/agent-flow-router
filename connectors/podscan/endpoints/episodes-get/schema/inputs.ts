import { z } from "zod";
import {
    zEpisodeId,
    zEpisodeVersionOptions,
    zTranscriptOptions,
} from "../../../schema/common.ts";

/** GET /episodes/{episode} */
export const zPathParams = z.strictObject({
    episode: zEpisodeId,
});

export const zQueryParams = z.strictObject({
    ...zTranscriptOptions,
    ...zEpisodeVersionOptions,
});
