import { defineProvider, presets } from "@shared/core";

/**
 * Perplexity (docs.perplexity.ai) - web-grounded answers from the Agent API
 * (the successor of Sonar Chat Completions), raw ranked results from the
 * Search API, page content from the Context API, embeddings, typed judgments
 * from the Decisions API and scheduled checks from the Monitor API, on
 * `https://api.perplexity.ai`, Bearer auth.
 *
 * POOLED TENANCY: one API Group serves every caller, so a monitor is an
 * OWNED RESOURCE (perplexity/monitor): only the workspace that created it
 * can read, change or run it, and its runs bill through the resource.
 *
 * Perplexity prices everything in US dollars, so the pool is dollars.
 * Errors are non-2xx `{ error: { message, type?, code? } }` bodies, or a
 * 422 `{ detail: [...] }` validation body.
 */
export default defineProvider({
    name: "perplexity",
    meta: {
        displayName: "Perplexity",
        summary:
            "Web-grounded answers, web search, page content, embeddings, decisions and web monitors.",
        description: "Perplexity runs real-time web search and answers " +
            "questions from what it finds. Its Sonar model writes an " +
            "answer grounded in live web results and returns the sources " +
            "it used, and can fetch specific pages for fuller context. " +
            "The Search API returns Perplexity's ranked web results " +
            "directly - title, URL, extracted snippet and dates - with " +
            "domain, date, recency, country and language filters, for " +
            "code or models that read the sources themselves. The Context " +
            "API returns the content of pages you already have URLs for, " +
            "the Embeddings API turns text and images into vectors, the " +
            "Decisions API answers yes/no, multiple-choice and scored " +
            "questions with probabilities, and monitors check a search or " +
            "a set of pages on a schedule and record what changed.",
        homepageUrl: "https://www.perplexity.ai",
        docsUrl: "https://docs.perplexity.ai",
        categories: ["ai-search", "web-search"],
        notes: [
            "Billed in US dollars at Perplexity's published API prices. " +
            "Failed, invalid and rate-limited requests are not charged.",
            "Search date filters take MM/DD/YYYY; results report dates as " +
            "YYYY-MM-DD.",
        ],
    },
    auth: { inject: presets.auth.bearer() },
    request: {
        baseUrl: "https://api.perplexity.ai",
        headers: { Accept: "application/json" },
    },
    timeouts: { requestMs: 60_000, runMs: 60_000 },
    usage: { credits: { default: { label: "US dollars" } } },
    output: {
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(
                data.output,
                "$.error.message",
            );
            const code = utils.json.optionalGet(data.output, "$.error.code");
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "Perplexity API error",
                ...(typeof code === "string" || typeof code === "number"
                    ? { code: String(code) }
                    : {}),
                raw: data.output,
            };
        },
    },
});
