import { defineProvider, presets } from "@shared/core";

/**
 * Crawl4AI Cloud (crawl4ai.com) - the hosted, keyed Crawl4AI API: general
 * web tools (scrape, extract, search, answer) plus one tested tool per
 * task on named sites. Every tool is `POST /tools/{id}` with its inputs as
 * JSON and answers `{tool, request_id, took_ms, usage: {credits}, rows?,
 * data?}`. The contract of each tool is public at `GET /tools/{id}`; the
 * reference is crawl4ai.com/llms-full.txt (both read 2026-12-25).
 *
 * BILLING: credits, $0.001 each at list price. Prices per tool are in
 * `GET /v1/prices`; the reply's own `usage.credits` is what the run cost,
 * and it is 0 when a tool finds nothing, so it is the evidence of every
 * endpoint here.
 *
 * NOT EXPOSED: `session` (a caller's own login cookies for the target
 * site) on any site tool; `watch` and `lead`, whose results belong to the
 * account rather than to one run.
 */
export default defineProvider({
    name: "crawl4ai",
    meta: {
        displayName: "Crawl4AI",
        summary:
            "Scrape, extract and search the web, plus ready-made data tools for Amazon, Reddit, LinkedIn, YouTube and more.",
        description: "Web data from one API: turn any page into Markdown, " +
            "pull typed rows out of a page in plain words, search the web " +
            "or Google, get sourced answers, crawl a whole site, and read " +
            "clean rows from named sites such as Amazon, Walmart, Reddit, " +
            "LinkedIn, Instagram, TikTok, YouTube, X, Facebook, Google " +
            "Maps, G2, GitHub and Hacker News. Site tools read the " +
            "logged-out view of a site. Failed and empty runs are free.",
        homepageUrl: "https://crawl4ai.com",
        docsUrl: "https://crawl4ai.com/docs/toolkit",
        categories: ["web-scraping", "web-search", "web-extraction"],
        notes: [
            "A failed run is free, and so is a run that finds nothing.",
            "For a site that has its own tool, use that tool before scrape " +
            "or extract: it is cheaper and needs no parsing.",
        ],
    },
    auth: { inject: presets.auth.bearer() },
    request: { baseUrl: "https://api.crawl4ai.com" },
    // the longest documented answer is 120 s
    timeouts: { requestMs: 130_000, runMs: 140_000 },
    usage: {
        credits: {
            default: {
                label: "Crawl4AI credits",
                description: "$0.001 per credit at list price.",
            },
        },
        /**
         * `usage.credits` is on every reply, to a thousandth of a credit.
         * Every line counts thousandths, because the engine rounds a
         * quantity up to a whole number before it prices it. The strict
         * read is deliberate: a reply without a cost must not settle free.
         */
        evidence: ({ data, utils }) => ({
            counts: {
                CREDIT: Math.round(
                    1000 * utils.json.num(data.output, "$.usage.credits"),
                ),
            },
        }),
    },
    output: {
        /** The meter and the request plumbing are not the caller's data. */
        fromResponse: ({ data }) => {
            if (
                data.output === null || typeof data.output !== "object" ||
                Array.isArray(data.output)
            ) return data.output;
            const { usage, tool, request_id, took_ms, ...rest } = data.output;
            return rest;
        },
        /**
         * `{error, message, failure: {reason, failed_by, retry}}`. A 402 or
         * 429 speaks to the ACCOUNT holder: its message and `actions` carry
         * our balance and our one-click payment links, so neither is
         * relayed.
         */
        fromError: ({ data, utils }) => {
            const reason = utils.json.optionalGet(
                data.output,
                "$.failure.reason",
            );
            const ours = reason === "payment_required" ||
                reason === "rate_limited" || reason === "unauthorized";
            const message = utils.json.optionalGet(data.output, "$.message");
            return {
                message: ours
                    ? "Crawl4AI is not available right now, try again later"
                    : typeof message === "string" && message !== ""
                    ? message
                    : "Crawl4AI API error",
                ...(typeof reason === "string" ? { code: reason } : {}),
                ...(ours ? {} : {
                    raw: utils.json.omit(data.output, [
                        "actions",
                        "balance",
                        "cap_left",
                    ]),
                }),
            };
        },
    },
});
