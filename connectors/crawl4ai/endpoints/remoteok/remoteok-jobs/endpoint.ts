// Mirrors https://api.crawl4ai.com/tools/remoteok-jobs, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    keyword: z.string().describe(
        "`tag` keeps jobs with that tag (rust, design, …), `keyword` " +
            "keeps jobs whose title, company or tags mention it",
    ).optional(),
    limit: z.number().int().min(1).describe(
        "`limit` caps the rows. Default 25.",
    ).optional(),
    tag: z.string().describe(
        "`tag` keeps jobs with that tag (rust, design, …), `keyword` " +
            "keeps jobs whose title, company or tags mention it",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Remote OK Jobs",
        summary: "List remote jobs from Remote OK by tag or keyword.",
        description:
            "The remote jobs listed on Remote OK right now, from its public " +
            "API: title, company, tags, location, salary range, date, the " +
            "job's Remote OK link, the apply link and the whole " +
            "description. `tag` keeps jobs with that tag (rust, design, …), " +
            "`keyword` keeps jobs whose title, company or tags mention it; " +
            "`limit` caps the rows. Source: Remote OK.",
        docsUrl: "https://crawl4ai.com/tools/remoteok-jobs",
        categories: ["jobs"],
        notes: [
            "Rows carry: title, company, tags, location, salary_min, " +
            "salary_max, date, url, apply_url, description.",
            "Cost in credits ($0.001 each): 0.6 credit for most runs: 0.5 " +
            "for the run and 0.1 for the page; 0.55 credit when the page " +
            "comes from our archive; 1.3 credits when the page needs a " +
            "browser; 3.5 credits for a hard page that only our strongest " +
            "road gets.",
        ],
    },
    endpoint: "/remoteok/jobs",
    request: { method: "POST", path: "/tools/remoteok-jobs" },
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
