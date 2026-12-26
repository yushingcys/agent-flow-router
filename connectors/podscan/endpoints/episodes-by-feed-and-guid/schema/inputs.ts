import { z } from "zod";
import { zTranscriptOptions } from "../../../schema/common.ts";

/** GET /episodes/search/by/feed-and-guid */
export const zQueryParams = z.strictObject({
    rss_feed: z.string().min(1).describe("Feed url (single lookup).")
        .optional(),
    guid: z.string().min(1).describe(
        "The RSS guid exactly as published (single lookup).",
    ).optional(),
    items: z.array(
        z.strictObject({
            rss_feed: z.string().min(1),
            guid: z.string().min(1),
        }),
    ).min(1).max(50).describe(
        "Batch lookup: up to 50 pairs, answered in order under `results`.",
    ).optional(),
    ...zTranscriptOptions,
});
