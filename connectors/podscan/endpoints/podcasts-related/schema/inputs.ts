import { z } from "zod";
import { zPodcastId } from "../../../schema/common.ts";

/** GET /podcasts/{podcast}/related_podcasts */
export const zPathParams = z.strictObject({
    podcast: zPodcastId,
});

export const zQueryParams = z.strictObject({
    similarity_source: z.enum([
        "legacy",
        "vector",
        "vector:content",
        "vector:demographics",
        "vector:commercial",
    ]).describe(
        "How to compare: legacy uses directory data, vector:content topics " +
            "and guests, vector:demographics audience, vector:commercial " +
            "sponsors and brand safety.",
    ).optional(),
});
