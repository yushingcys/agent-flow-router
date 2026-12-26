import { z } from "zod";
import { zPodcastId, zTranscriptOptions } from "../../../schema/common.ts";

/** GET /podcasts/{podcast}/latest/episode */
export const zPathParams = z.strictObject({
    podcast: zPodcastId,
});

export const zQueryParams = z.strictObject({
    ...zTranscriptOptions,
});
