import { z } from "zod";
import { zPodcastId } from "../../../schema/common.ts";

/** GET /podcasts/{podcast}/chart-history */
export const zPathParams = z.strictObject({
    podcast: zPodcastId,
});

export const zQueryParams = z.strictObject({
    days: z.number().int().min(7).max(30).describe(
        "Days of history (default 30).",
    ).optional(),
});
