// Mirrors https://api.crawl4ai.com/tools/google-news, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    country: z.string().describe(
        "`lang` (like en-US) and `country` (like US) pick the edition. " +
            "Default US.",
    ).optional(),
    lang: z.string().describe(
        "`lang` (like en-US) and `country` (like US) pick the edition. " +
            "Default en-US.",
    ).optional(),
    limit: z.number().int().min(1).describe(
        "`limit` caps the rows, up to 100. Default 25.",
    ).optional(),
    query: z.string().min(1).describe(
        "Words to find headlines by: a topic, a company, a person.",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Google News Headlines",
        summary: "Search Google News headlines by topic, company or person.",
        description:
            "Headlines for a query from Google News: title, the publishing " +
            "source, the article's real address (and Google's link), time, " +
            "the article's image (the picture Google News shows for it) and " +
            "its snippet (the text Bing News shows for the same article, " +
            "else the description on the article's own page; null when " +
            "neither has one). `lang` (like en-US) and `country` (like US) " +
            "pick the edition; `limit` caps the rows, up to 100.",
        docsUrl: "https://crawl4ai.com/tools/google-news",
        categories: ["news-search"],
        notes: [
            "Rows carry: title, source, url, google_url, published, " +
            "snippet, image, summary.",
        ],
    },
    endpoint: "/google/news",
    request: { method: "POST", path: "/tools/google-news" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1000 } }),
    },
});
