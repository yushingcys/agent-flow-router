import { z } from "zod";
import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { pollJob, startJob, stopJob } from "../../../schema/job.ts";

/**
 * `POST /tools/batch` with `tool: "scrape"` - many pages as one job, at a
 * flat 0.5 credit a URL; one that never answered is refunded. The vendor
 * reads the shared options from the first input only, so they sit beside
 * `urls` here and `toRequest` puts them there.
 */
export const zBatchBody = z.object({
    urls: z.array(z.string().regex(/^https?:\/\//)).min(1).max(100).describe(
        "The pages to read, at most 100.",
    ),
    format: z.enum(["md", "html", "both"]).describe(
        "What comes back for each page.",
    ).optional(),
    proxy: z.enum(["standard", "extra"]).describe(
        "extra also tries residential addresses when a site refuses.",
    ).optional(),
    country: z.string().regex(/^[A-Za-z]{2}$/).describe(
        "Two-letter country the pages are fetched from.",
    ).optional(),
    parse: z.array(z.enum(["links", "media", "metadata", "tables"])).describe(
        "Also return these parts of each page as data.",
    ).optional(),
}).strict();

export default defineEndpoint({
    meta: {
        displayName: "Crawl4AI Batch Scrape",
        summary: "Read up to 100 pages as Markdown in one background run.",
        description: "Give a list of URLs and get every page as Markdown or " +
            "HTML. The run stays RUNNING while the pages are read and " +
            "completes with one row per page; a page that failed carries " +
            "its error and is not charged. $0.0005 a page.",
        docsUrl: "https://crawl4ai.com/docs/toolkit",
        categories: ["web-scraping", "web-extraction"],
        notes: [
            "For one page use /web/scrape: it answers at once and is " +
            "cheaper.",
            "Stopping the run keeps and bills the pages already read.",
        ],
    },
    endpoint: "/web/scrape-batch",
    request: { method: "POST", path: "/tools/batch" },
    input: {
        schema: {
            body: zBatchBody.extend({
                format: zBatchBody.shape.format.unwrap().default("md"),
            }),
        },
        toRequest: ({ data }) => {
            const { urls, ...options } = (data.input.body ?? {}) as Record<
                string,
                unknown
            >;
            return {
                ...data.input,
                body: {
                    tool: "scrape",
                    inputs: (urls as string[]).map((url, i) =>
                        i === 0 ? { url, ...options } : { url }
                    ),
                } as never,
            };
        },
    },
    timeouts: { requestMs: 60_000, pollMs: 5_000, runMs: 3_600_000 },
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
                CREDIT: Math.round(1000 * (0.5 * data.input.body.urls.length)),
            },
        }),
    },
});
