import { defineProvider } from "@shared/core";

/**
 * Scrape.do (scrape.do) - one GET that fetches any public URL through
 * rotating datacenter, residential or mobile proxies, with optional
 * headless-browser rendering. API mode only
 * (https://scrape.do/documentation, read 2026-12-25); the account token
 * rides the `token` query parameter, the one place API mode reads it.
 *
 * BILLING: prepaid credits, 1 / 5 / 10 / 25 per successful request by proxy
 * and rendering mode, and a fixed rate for about 25 named domains
 * (https://scrape.do/documentation/request-costs). Every response states
 * its real cost in the `Scrape.do-Request-Cost` header, which the vendor
 * calls authoritative and which settles the run. Credits cost $0.11 per
 * 1,000 on Hobby down to $0.06 on Advanced (https://scrape.do/pricing).
 */
export default defineProvider({
    name: "scrape-do",
    meta: {
        displayName: "Scrape.do",
        summary:
            "Fetch any public page through rotating proxies, with optional JavaScript rendering and country targeting.",
        description: "Scrape.do fetches a public URL for you and returns the " +
            "page: anti-bot systems and captchas are handled, requests go " +
            "out through rotating datacenter or residential and mobile " +
            "proxies in 150+ countries, and a headless browser can render, " +
            "click, scroll and take screenshots before the page comes back " +
            "as HTML or Markdown. Failed requests are free.",
        homepageUrl: "https://scrape.do",
        docsUrl: "https://scrape.do/documentation",
        categories: ["web-scraping"],
    },
    auth: {
        inject: ({ data }) => ({
            ...data.request,
            query: { ...data.request.query, token: [data.params.apiKey] },
        }),
    },
    request: { baseUrl: "https://api.scrape.do" },
    timeouts: { requestMs: 130_000, runMs: 140_000 },
    usage: {
        credits: {
            default: {
                label: "Scrape.do credits",
                description: "Prepaid API credits: $29 per 250,000 on the " +
                    "Hobby plan ($0.000116 each), less on larger plans.",
            },
        },
    },
    output: {
        /** Failures are JSON: `{StatusCode, ErrorType, Message: [...]}`. */
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(data.output, "$.Message");
            const code = utils.json.optionalGet(data.output, "$.ErrorType");
            return {
                message: Array.isArray(message) && message.length > 0
                    ? message.map((line) => String(line)).join(" ")
                    : typeof message === "string" && message !== ""
                    ? message
                    : "Scrape.do could not fetch the page",
                ...(typeof code === "string" && code !== "" ? { code } : {}),
                raw: data.output,
            };
        },
    },
});
