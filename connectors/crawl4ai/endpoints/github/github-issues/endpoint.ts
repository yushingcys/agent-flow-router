// Mirrors https://api.crawl4ai.com/tools/github-issues, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    labels: z.string().describe(
        "`labels` a comma list every issue must carry",
    ).optional(),
    limit: z.number().int().min(1).describe(
        "The most rows of one page. Default 30.",
    ).optional(),
    page: z.number().int().min(1).describe(
        "The page of results to read, from 1. Default 1.",
    ).optional(),
    pull_requests: z.boolean().describe(
        "GitHub's list holds pull requests too: `pull_requests` true " +
            "keeps them, false drops them, so a page can give fewer rows " +
            "than `limit`. Default false.",
    ).optional(),
    repo: z.string().min(1).describe(
        "`repo` is owner/name or the repository URL",
    ),
    sort: z.string().describe(
        "`sort` created, updated or comments, newest or most first. " +
            "Default created.",
    ).optional(),
    state: z.string().describe(
        "`state` open, closed or all. Default open.",
    ).optional(),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "GitHub Issues",
        summary: "List the issues of a GitHub repository by state, label and " +
            "sort order.",
        description:
            "The issues of one GitHub repository, one row per issue: " +
            "number, title, url, state, author, labels, comment count, " +
            "created and updated times, the whole body. `repo` is " +
            "owner/name or the repository URL; `state` open, closed or all; " +
            "`labels` a comma list every issue must carry; `sort` created, " +
            "updated or comments, newest or most first. GitHub's list holds " +
            "pull requests too: `pull_requests` true keeps them, false " +
            "drops them, so a page can give fewer rows than `limit`. GitHub " +
            "rate-limits unauthenticated calls: a refused call gives no " +
            "rows and one warning line.",
        docsUrl: "https://crawl4ai.com/tools/github-issues",
        categories: ["github"],
        notes: [
            "Rows carry: number, title, url, state, author, labels, " +
            "comments, created, updated, is_pull_request, body.",
            "Cost in credits ($0.001 each): 1 credit a run.",
        ],
    },
    endpoint: "/github/issues",
    request: { method: "POST", path: "/tools/github-issues" },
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
