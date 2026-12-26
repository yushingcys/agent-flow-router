// Mirrors https://api.crawl4ai.com/tools/weworkremotely-jobs, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    category: z.string().describe(
        "`category` picks the feed: programming, design, devops, " +
            "support, sales, product, management, other or all (`other` " +
            "sits behind a Cloudflare challenge today: no rows, no charge). " +
            "Default programming.",
    ).optional(),
    keyword: z.string().describe(
        "`keyword` keeps jobs whose title or company mentions it.",
    ).optional(),
    limit: z.number().int().min(1).max(100).describe(
        "`limit` caps the rows (up to 100). Default 25.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "We Work Remotely Jobs",
        summary:
            "List remote jobs from We Work Remotely by category or keyword.",
        description:
            "The newest jobs in one We Work Remotely category feed: job " +
            "title, company, the job's page, region, the feed's category, " +
            "the job type (Full-Time or Contract; the programming feed " +
            "carries none), publication time and the whole description. " +
            "`category` picks the feed: programming, design, devops, " +
            "support, sales, product, management, other or all (`other` " +
            "sits behind a Cloudflare challenge today: no rows, no charge). " +
            "`keyword` keeps jobs whose title or company mentions it. " +
            "`limit` caps the rows (up to 100). One fetch per run.",
        docsUrl: "https://crawl4ai.com/tools/weworkremotely-jobs",
        categories: ["jobs"],
        notes: [
            "Rows carry: title, company, url, region, category, type, " +
            "published, description.",
            "Cost in credits ($0.001 each): 0.6 credit for most runs: 0.5 " +
            "for the run and 0.1 for the page; 0.55 credit when the page " +
            "comes from our archive; 1.3 credits when the page needs a " +
            "browser; 3.5 credits for a hard page that only our strongest " +
            "road gets.",
        ],
    },
    endpoint: "/weworkremotely/jobs",
    request: { method: "POST", path: "/tools/weworkremotely-jobs" },
    input: { schema: { body: zBody } },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: () => ({ counts: { CREDIT: 600 } }),
    },
});
