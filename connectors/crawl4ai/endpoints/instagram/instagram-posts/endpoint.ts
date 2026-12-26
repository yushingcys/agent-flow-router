// Mirrors https://api.crawl4ai.com/tools/instagram-posts, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    limit: z.number().int().min(1).describe(
        "The most rows in one answer, 1 to 48; the answer's next_cursor " +
            "gets the next ones. Default 12.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
    username: z.string().min(1).describe(
        "`username` is the account (@name or profile URL)",
    ),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Instagram Posts",
        summary: "Read the latest posts of a public Instagram account.",
        description:
            "The latest posts of one public Instagram account, pinned " +
            "first, then newest first: media id, code, URL, whole caption, " +
            "likes, comments, time posted, kind (photo, video, reel, " +
            "carousel), image, video URL and owner. Gives the 12 latest " +
            "posts; a post or reel link gives that one post.",
        docsUrl: "https://crawl4ai.com/tools/instagram-posts",
        categories: ["instagram"],
        notes: [
            "Rows carry: id, code, url, caption, likes, comments, taken_at, " +
            "kind, image, video_url, owner.",
            "When the site's own page fails, a second source may answer at " +
            "3 credits a record.",
        ],
    },
    endpoint: "/instagram/posts",
    request: { method: "POST", path: "/tools/instagram-posts" },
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
