import { z } from "zod";
import { zTranscriptOptions } from "../../../schema/common.ts";

/** GET /episodes/search/by/feed-and-date */
export const zQueryParams = z.strictObject({
    rss_feed: z.string().min(1).describe("Feed url (single lookup).")
        .optional(),
    posted_at: z.string().min(1).describe(
        "Publish time, ISO 8601. A bare date means midnight UTC (single " +
            "lookup).",
    ).optional(),
    items: z.array(
        z.strictObject({
            rss_feed: z.string().min(1),
            posted_at: z.string().min(1),
        }),
    ).min(1).max(50).describe(
        "Batch lookup: up to 50 pairs, answered in order under `results`.",
    ).optional(),
    tolerance_hours: z.number().int().min(0).max(168).describe(
        "Hours to look on each side of posted_at (default 24).",
    ).optional(),
    ...zTranscriptOptions,
});
