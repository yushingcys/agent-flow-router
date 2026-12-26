import { z } from "zod";
import { zPodcastId } from "../../../schema/common.ts";

/** GET /podcasts/{podcast}/discover */
export const zPathParams = z.strictObject({
    podcast: zPodcastId,
});

export const zQueryParams = z.strictObject({
    indices: z.array(z.enum(["content", "demographics", "commercial"])).min(1)
        .max(3).describe("What to compare (default content).").optional(),
    weights: z.array(z.number().min(0).max(1)).min(1).max(3).describe(
        "One 0 to 1 weight per index, same order as indices (default " +
            "equal).",
    ).optional(),
    limit: z.number().int().min(1).max(50).describe(
        "Podcasts to return (default 20, max 50).",
    ).optional(),
});
