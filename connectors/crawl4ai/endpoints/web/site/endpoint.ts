import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { pollJob, startJob, stopJob } from "../../../schema/job.ts";

/** `POST /tools/site` - always a job: 0.6 credit for the crawl plus each
 *  page at its scrape price (0.1 for a plain one). `max_pages` is the cost
 *  bound, so it is required, and capped at 100 (the vendor allows 500) to
 *  keep one run's output readable. */
export const zSiteBody = z.object({
    url: z.string().regex(/^https?:\/\//).describe(
        "The start page; its links are followed inside the same site.",
    ),
    max_pages: z.number().int().min(1).max(500).describe(
        "The most pages to read. Each one is charged.",
    ).optional(),
    depth: z.number().int().min(0).max(5).describe(
        "How many levels of links below the start page. Default 2.",
    ).optional(),
    include: z.string().min(1).describe(
        "Follow only matching URLs: a path prefix (/docs) or a glob with *.",
    ).optional(),
    exclude: z.string().min(1).describe(
        "Never follow matching URLs: a path prefix or a glob with *.",
    ).optional(),
    include_subdomains: z.boolean().describe(
        "Also follow links to subdomains.",
    ).optional(),
    content: z.enum(["md", "html", "none"]).describe(
        "What each row carries: Markdown (the default), HTML, or none for " +
            "only the URL, title and status.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Crawl4AI Crawl Site",
        summary: "Crawl a site from one URL and get every page as Markdown.",
        description: "Give a start page: its links are followed inside the " +
            "site, level by level, and every page comes back as Markdown. " +
            "Narrow it with a depth and with include or exclude patterns. " +
            "The run stays RUNNING while the site is read and completes " +
            "with one row per page.",
        docsUrl: "https://crawl4ai.com/tools/site",
        categories: ["web-scraping", "web-extraction"],
        notes: [
            "Rows carry: url, level, title, status, markdown or html, " +
            "links, and error on a page that failed.",
            "To see a site's URLs first without reading the pages, use " +
            "/web/scan.",
            "Stopping the run keeps and bills the pages already read.",
        ],
    },
    endpoint: "/web/site",
    request: { method: "POST", path: "/tools/site" },
    input: {
        schema: {
            body: zSiteBody.extend({
                max_pages: zSiteBody.shape.max_pages.unwrap().max(100),
            }),
        },
    },
    timeouts: { requestMs: 60_000, pollMs: 5_000, runMs: 3_720_000 },
    lifecycle: { start: startJob, poll: pollJob, stop: stopJob },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.CREDIT,
            label: "thousandths of a credit",
            consumes: { credit: "default", amount: 0.001 },
        },
        estimate: ({ data }) => ({
            counts: {
                CREDIT: Math.round(
                    1000 * (0.6 + 0.1 * data.input.body.max_pages),
                ),
            },
        }),
    },
});
