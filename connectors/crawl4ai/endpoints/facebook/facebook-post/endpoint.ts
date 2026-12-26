// Mirrors https://api.crawl4ai.com/tools/facebook-post, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    post: z.string().min(1).describe(
        "`post` is the post's facebook.com URL (/posts/, permalink.php, " +
            "photo, videos, reel or share link).",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Facebook Post",
        summary: "Read one public Facebook post: text, reactions, comments, " +
            "shares and media.",
        description:
            "One public Facebook post as one row: id, URL, author, text, " +
            "time posted, reactions in total and by type, comments, shares, " +
            "photos and videos, and where it was posted. Takes about 5 to " +
            "25 s; when the page fails, a slower second source answers.",
        docsUrl: "https://crawl4ai.com/tools/facebook-post",
        categories: ["facebook"],
        notes: [
            "Rows carry: post_id, url, author_name, author_id, author_url, " +
            "page_id, text, created_at, reactions, reactions_by_type, " +
            "comments, shares, media, posted_to.",
            "When the site's own page fails, a second source may answer at " +
            "3 credits a record.",
        ],
    },
    endpoint: "/facebook/post",
    request: { method: "POST", path: "/tools/facebook-post" },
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
