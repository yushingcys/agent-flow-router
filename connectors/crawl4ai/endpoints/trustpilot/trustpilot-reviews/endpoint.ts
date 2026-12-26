// Mirrors https://api.crawl4ai.com/tools/trustpilot-reviews, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    domain: z.string().min(1).describe(
        "The company's site as Trustpilot names it (www.notion.so), or " +
            "its Trustpilot link.",
    ),
    limit: z.number().int().min(1).describe(
        "The most reviews returned from the page (a page holds 20). " +
            "Default 20.",
    ).optional(),
    page: z.number().int().min(1).describe(
        "A page of 20 reviews, 1 to 10: Trustpilot shows 200 reviews of " +
            "one list without login. Use search to read further. Default 1.",
    ).optional(),
    search: z.string().describe(
        "Trustpilot's review search, at most 100 characters (an emoji " +
            'counts 2): words, "a phrase", AND, OR, NOT in capitals. Each ' +
            "search has its own 10 pages. A search with over 200 matches " +
            "(the warnings count them): send it again with AND X added, " +
            "then with AND NOT X added; no OR or brackets in a split.",
    ).optional(),
    stars: z.number().int().describe(
        "Only reviews with at least this many stars, 1 to 5 " +
            "(Trustpilot's own filter). Default 1.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Trustpilot Reviews",
        summary: "Read the Trustpilot reviews of a company by its domain.",
        description:
            "A company's Trustpilot reviews, newest first: rating, title, " +
            "text, dates, reviewer name, country and review count, " +
            "verified, likes, link, language. `domain` as Trustpilot names " +
            "it (www.notion.so); `stars` = at least that rating. `page` " +
            "(20) stops at 10: Trustpilot shows 200 reviews of a list " +
            'without login. `search` (100 chars, emoji = 2): words, "a ' +
            'phrase", AND/OR/NOT in capitals; each has 10 pages. Over 200 ' +
            "matches (warnings count them)? Add AND X, then AND NOT X (no " +
            "OR, no brackets). 2-16 s; a failed page falls back to a widget " +
            "(pages 1-5), a slow source (page 1); not for a search.",
        docsUrl: "https://crawl4ai.com/tools/trustpilot-reviews",
        categories: ["company-reviews"],
        notes: [
            "Rows carry: review_id, url, rating, title, text, date, " +
            "experience_date, author, author_country, author_review_count, " +
            "verified, likes, lang.",
            "When the site's own page fails, a second source may answer at " +
            "3 credits a record.",
        ],
    },
    endpoint: "/trustpilot/reviews",
    request: { method: "POST", path: "/tools/trustpilot-reviews" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 2090 } }),
    },
});
