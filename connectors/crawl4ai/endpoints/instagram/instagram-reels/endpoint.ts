// Mirrors https://api.crawl4ai.com/tools/instagram-reels, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    details: z.boolean().describe(
        "true reads each reel once more for its caption, hashtags, " +
            "mentions, time, video and audio title: one more fetch a reel, " +
            "about 1 to 2 s more. Default false.",
    ).optional(),
    limit: z.number().int().min(1).describe(
        "The most reels in one answer; a visitor sees the 12 latest. " +
            "Default 12.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
    username: z.string().min(1).describe(
        "The account: @name or an instagram.com URL.",
    ),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Instagram Reels",
        summary:
            "Read the latest reels of a public Instagram account with their " +
            "plays, likes and comments.",
        description:
            "The latest reels of one public Instagram account, pinned " +
            "first, then newest first: id, code, URL, plays, likes, " +
            "comments and thumbnail. `details` adds caption, hashtags, " +
            "mentions, time, video and audio. Gives the 12 latest reels, as " +
            "a logged-out visitor sees them.",
        docsUrl: "https://crawl4ai.com/tools/instagram-reels",
        categories: ["instagram"],
        notes: [
            "Rows carry: id, code, url, plays, likes, comments, thumbnail, " +
            "caption, hashtags, mentions, taken_at, video_url, audio_title.",
            "When the site's own page fails, a second source may answer at " +
            "3 credits a record.",
        ],
    },
    endpoint: "/instagram/reels",
    request: { method: "POST", path: "/tools/instagram-reels" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 990 } }),
    },
});
