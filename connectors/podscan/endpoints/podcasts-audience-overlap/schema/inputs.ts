import { z } from "zod";
import { zPodcastId } from "../../../schema/common.ts";

/** GET /podcasts/{podcast}/audience-overlap */
export const zPathParams = z.strictObject({
    podcast: zPodcastId,
});

export const zQueryParams = z.strictObject({
    window: z.enum(["30d", "90d", "365d", "all"]).describe(
        "Listening window (default 90d).",
    ).optional(),
    limit: z.number().int().min(1).max(200).describe(
        "Podcasts to return (default 50, max 200).",
    ).optional(),
    sort: z.enum([
        "jaccard",
        "lift",
        "source_overlap_pct",
        "target_overlap_pct",
        "shared_listeners",
        "podcast_audience_size",
    ]).describe("Sort field (default jaccard).").optional(),
    min_shared: z.number().int().min(1).describe(
        "Fewest shared listeners in the sample (default 5).",
    ).optional(),
});
