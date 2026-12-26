import { z } from "zod";
import { zScrapeOptions, zWebhook } from "./common.ts";

/**
 * Monitor fragments, mirrored from v2-openapi.json `MonitorCreateRequest`
 * and https://docs.firecrawl.dev/features/monitoring, read 2026-12-25.
 * `.strict()` where the scrape mirrors are not: a monitor spends credits on
 * a schedule, and `notification.slack` posts to the ONE Slack workspace the
 * shared Firecrawl account is connected to, so it is not offered.
 */

export const zMonitorPath = z.object({
    monitorId: z.uuid().describe(
        "The id of a monitor YOU OWN, from /monitors/create or " +
            "/monitors/list.",
    ),
}).strict();

/** Optional on every target: a stable id of the caller's own. */
const id = z.uuid().describe(
    "Stable id for this target; generated if omitted.",
).optional();

const domains = z.array(z.string()).max(50);

export const zMonitorTarget = z.discriminatedUnion("type", [
    z.object({
        id,
        type: z.literal("scrape"),
        urls: z.array(z.url()).min(1).describe(
            "Known pages to watch. 1 credit per URL per check, plus the " +
                "scrape options' own costs.",
        ),
        scrapeOptions: zScrapeOptions.optional(),
    }).strict(),
    z.object({
        id,
        type: z.literal("crawl"),
        url: z.url().describe("The site to crawl on every check."),
        /** Tightened HERE, not at a binding (a union member has none): the
         *  crawl default is 10,000 pages, billed on every check. */
        crawlOptions: z.object({
            limit: z.number().int().min(1).describe(
                "Most pages to crawl per check, 1 credit each. Required.",
            ),
            maxDepth: z.number().int().min(0).optional(),
            includePaths: z.array(z.string()).optional(),
            excludePaths: z.array(z.string()).optional(),
        }).strict(),
        scrapeOptions: zScrapeOptions.optional(),
    }).strict(),
    z.object({
        id,
        type: z.literal("search"),
        queries: z.array(z.string().min(1).max(256)).min(1).max(12).describe(
            "Web searches to run on every check (1-12). Each bills 2 " +
                "credits per 10 results.",
        ),
        searchWindow: z.enum(["5m", "15m", "1h", "6h", "24h", "7d"]).describe(
            "Only results published within this window (default 24h).",
        ).optional(),
        maxResults: z.number().int().min(1).max(50).describe(
            "Results to evaluate per check across all queries (default 10).",
        ).optional(),
        includeDomains: domains.describe("Only these domains.").optional(),
        excludeDomains: domains.describe("Never these domains.").optional(),
    }).strict(),
]);

/** `POST /v2/monitor` body. */
export const zMonitorBody = z.object({
    name: z.string().min(1).max(256),
    schedule: z.object({
        cron: z.string().describe(
            "Five-field cron expression, at most every 5 minutes, e.g. " +
                "*/30 * * * *.",
        ).optional(),
        text: z.string().describe(
            "Plain-language schedule instead of cron: every 30 minutes, " +
                "hourly, daily at 9:00, weekly.",
        ).optional(),
        timezone: z.string().describe("IANA timezone (default UTC).")
            .optional(),
    }).strict().describe("When to check. Give either cron or text."),
    targets: z.array(zMonitorTarget).min(1).max(50).describe(
        "What to watch: known pages (scrape), a whole site (crawl) or new " +
            "web results (search). Types can be mixed.",
    ),
    goal: z.string().max(2000).describe(
        "What counts as a meaningful change, in plain language. Turns on " +
            "judging: 1 credit per changed page or result judged. Required " +
            "for search targets unless judgeEnabled is false.",
    ).optional(),
    judgeEnabled: z.boolean().describe(
        "Judge changes against goal (default true when a goal is set).",
    ).optional(),
    webhook: zWebhook.extend({
        events: z.array(z.enum(["monitor.page", "monitor.check.completed"]))
            .describe("Events to deliver (default both).").optional(),
    }).describe(
        "Where to POST each changed page and each finished check.",
    ).optional(),
    notification: z.object({
        email: z.object({
            enabled: z.boolean().optional(),
            recipients: z.array(z.email()).max(25).optional(),
            includeDiffs: z.boolean().describe(
                "Put the page changes in the email.",
            ).optional(),
        }).strict(),
    }).strict().describe("Email summaries of changes and errors.").optional(),
    retentionDays: z.number().int().min(1).max(365).describe(
        "Days to keep check history (default 30).",
    ).optional(),
}).strict();
