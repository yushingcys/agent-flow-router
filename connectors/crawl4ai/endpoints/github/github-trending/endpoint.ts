// Mirrors https://api.crawl4ai.com/tools/github-trending, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    limit: z.number().int().min(1).describe(
        "The most repositories returned. Default 25.",
    ).optional(),
    since: z.string().describe(
        "`since` is daily, weekly or monthly. Default daily.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "GitHub Trending",
        summary:
            "List the repositories trending on GitHub today, this week or " +
            "this month.",
        description:
            "The repositories trending on GitHub today: name, description, " +
            "language, stars and stars gained today. `since` is daily, " +
            "weekly or monthly.",
        docsUrl: "https://crawl4ai.com/tools/github-trending",
        categories: ["github"],
        notes: [
            "Rows carry: name, url, description, language, stars, forks, " +
            "stars_today.",
        ],
    },
    endpoint: "/github/trending",
    request: { method: "POST", path: "/tools/github-trending" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 1820 } }),
    },
});
