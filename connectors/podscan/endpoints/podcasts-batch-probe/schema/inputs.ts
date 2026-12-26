import { z } from "zod";
import { zPodcastId } from "../../../schema/common.ts";

/** POST /podcasts/batch-probe */
export const zBody = z.strictObject({
    podcast_ids: z.array(zPodcastId).min(1).max(100).describe(
        "1 to 100 podcast ids.",
    ),
    episodes_to_check: z.number().int().min(1).max(25).describe(
        "How many recent episodes to look through per podcast (default 10).",
    ).optional(),
    active_within_days: z.number().int().min(1).max(365).describe(
        "Only podcasts that posted within this many days.",
    ).optional(),
    has_guests: z.boolean().describe("Only episodes with (or without) guests.")
        .optional(),
    has_hosts: z.boolean().describe("Only episodes with (or without) hosts.")
        .optional(),
    has_sponsors: z.boolean().describe(
        "Only episodes with (or without) sponsors.",
    ).optional(),
});
