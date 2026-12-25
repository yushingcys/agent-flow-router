// Mirrors https://api.crawl4ai.com/tools/indeed-jobs, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    country: z.string().describe(
        "`country` the Indeed site outside the US, like de or gb (empty = US)",
    ).optional(),
    limit: z.number().int().min(1).describe(
        "The most job cards in one answer, 1 to 50, in Indeed's order. " +
            "Page 1 only (about 15 jobs); Indeed shows later pages only to " +
            "signed-in visitors. Default 15.",
    ).optional(),
    location: z.string().describe(
        "`location` a city, state or 'Remote' (empty = anywhere)",
    ).optional(),
    query: z.string().min(1).describe(
        "`query` is the search text",
    ),
    start: z.number().int().describe(
        "The first page's offset: 0, 10, 20 ... up to 990. Above 0 " +
            "gives no rows today: Indeed shows later pages only to " +
            "signed-in visitors. Default 0.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Indeed Jobs",
        summary: "Search Indeed job listings by title and place.",
        description:
            "Job cards from Indeed's search results: job key, title, " +
            "company, location, a remote flag, the salary text, job type, " +
            "posting age, publish date, the job page URL and the card's " +
            "description snippet, whole. `query` is the search text; " +
            "`location` a city, state or 'Remote' (empty = anywhere); " +
            "`country` the Indeed site outside the US, like de or gb (empty " +
            "= US); `limit` up to 50. Page 1 only (about 15 jobs): Indeed " +
            "shows later pages only to signed-in visitors, so `start` above " +
            "0 gives no rows. A page takes 5 to 20 s.",
        docsUrl: "https://crawl4ai.com/tools/indeed-jobs",
        categories: ["jobs"],
        notes: [
            "Rows carry: jobkey, title, company, location, remote, salary, " +
            "job_type, posted, published, url, snippet.",
        ],
    },
    endpoint: "/indeed/jobs",
    request: { method: "POST", path: "/tools/indeed-jobs" },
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
