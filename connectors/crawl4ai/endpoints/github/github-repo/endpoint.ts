// Mirrors https://api.crawl4ai.com/tools/github-repo, read 2026-12-25.
import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";

export const zBody = z.object({
    releases: z.number().int().describe(
        "`releases` caps the release rows (0 for none). Default 5.",
    ).optional(),
    repo: z.string().min(1).describe(
        "`repo` is owner/name or the repository URL",
    ),
    timeout: z.number().min(5).max(120).describe(
        "Answer within this many seconds, or stop for free. Default 22.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "GitHub Repository",
        summary:
            "Read one GitHub repository: stars, forks, topics, license and " +
            "latest releases.",
        description:
            "One GitHub repository's facts, then its latest releases: the " +
            "first row is the repository (stars, forks, open issues, " +
            "language, license, topics, homepage, created and last push), " +
            "the rows after it are releases (tag, published, the whole " +
            "release notes). `repo` is owner/name or the repository URL; " +
            "`releases` caps the release rows (0 for none).",
        docsUrl: "https://crawl4ai.com/tools/github-repo",
        categories: ["github"],
        notes: [
            "Rows carry: kind, name, url, description, stars, forks, " +
            "open_issues, language, license, topics, homepage, created, " +
            "pushed, archived, tag, published, notes.",
        ],
    },
    endpoint: "/github/repo",
    request: { method: "POST", path: "/tools/github-repo" },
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
