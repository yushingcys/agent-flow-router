// Mirrors https://api.crawl4ai.com/tools/instagram-hashtag, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    limit: z.number().int().min(1).max(50).describe(
        "The most posts in one answer. A little-known tag gives at most " +
            "7. Default 20.",
    ).optional(),
    media_type: z.string().describe(
        "Keep only these kinds: image, video, reel or carousel, or " +
            "several separated by commas. A reel from Instagram's popular " +
            "search shows as video.",
    ).optional(),
    since: z.string().describe(
        "Keep only posts from this day on, as YYYY-MM-DD (UTC). A post " +
            "with no time is left out. Works on the posts already fetched, " +
            "so a page can hold fewer than limit.",
    ).optional(),
    sort: z.string().describe(
        "top (default) or recent: recent sorts the found posts newest first.",
    ).optional(),
    tag: z.string().min(1).describe(
        "The hashtag without the #, for example space; letters, digits and _.",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
    until: z.string().describe(
        "Keep only posts up to this day, as YYYY-MM-DD (UTC); the whole " +
            "day counts. A post with no time is left out. Works on the " +
            "posts already fetched, so a page can hold fewer than limit.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Instagram Hashtag",
        summary: "Find public Instagram posts that carry a hashtag.",
        description:
            "Public Instagram posts that carry one hashtag: code, URL, " +
            "text, author, media type and, when shown, likes, comments and " +
            "time. Posts Google found come first, then Instagram's popular " +
            "posts. `media_type`, `since` and `until` filter the fetched " +
            "posts, so a page can hold fewer than `limit`.",
        docsUrl: "https://crawl4ai.com/tools/instagram-hashtag",
        categories: ["instagram"],
        notes: [
            "Rows carry: code, url, caption, likes, comments, taken_at, " +
            "author, media_type.",
        ],
    },
    endpoint: "/instagram/hashtag",
    request: { method: "POST", path: "/tools/instagram-hashtag" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1490 } }),
    },
});
