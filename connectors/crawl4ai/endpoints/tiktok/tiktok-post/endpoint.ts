// Mirrors https://api.crawl4ai.com/tools/tiktok-post, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    post: z.string().min(1).describe(
        "`post` is the post's URL or its id (the long number after /video/).",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "TikTok Video",
        summary:
            "Read one TikTok video: caption, plays, likes, shares, music " +
            "and author.",
        description: "One public TikTok video post as one row: its text and " +
            "hashtags, when it was posted, the author (handle, name, " +
            "followers, verified), plays, likes, comments, shares and " +
            "saves, length, cover, sound and subtitles. `post` is the " +
            "post's URL or its id (the long number after /video/). About 1 " +
            "s; when TikTok does not answer, a slower second source does.",
        docsUrl: "https://crawl4ai.com/tools/tiktok-post",
        categories: ["tiktok"],
        notes: [
            "Rows carry: post_id, url, description, hashtags, created_at, " +
            "author, stats, duration_s, cover, music, subtitles, region.",
            "When the site's own page fails, a second source may answer at " +
            "3 credits a record.",
        ],
    },
    endpoint: "/tiktok/post",
    request: { method: "POST", path: "/tools/tiktok-post" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 900 } }),
    },
});
