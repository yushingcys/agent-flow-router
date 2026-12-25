// Mirrors https://api.crawl4ai.com/tools/hackernews-front, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    limit: z.number().int().min(1).describe(
        "`limit` caps the rows (max 90, three pages). Default 30.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Hacker News Front Page",
        summary: "List the stories on the Hacker News front page.",
        description:
            "The stories on the Hacker News front page, in front-page order " +
            "(rank 1 first): title, link, points, author, age, comment " +
            "count. `limit` caps the rows (max 90, three pages).",
        docsUrl: "https://crawl4ai.com/tools/hackernews-front",
        categories: ["hackernews"],
        notes: [
            "Rows carry: rank, title, url, site, score, author, age, comments.",
        ],
    },
    endpoint: "/hackernews/front",
    request: { method: "POST", path: "/tools/hackernews-front" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1650 } }),
    },
});
