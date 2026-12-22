import { defineProvider, presets } from "@shared/core";

/**
 * Parallel (parallel.ai) - web search, page extraction and live vertical
 * search (flights, hotels, places, shopping, images) for AI agents. Nine
 * synchronous JSON endpoints on `https://api.parallel.ai`, auth
 * `x-api-key: <key>`.
 *
 * Billing is in US dollars per published price list
 * (docs.parallel.ai/getting-started/pricing, read 2026-12-22). Responses
 * carry a `usage` list of SKU counts but no amount, so there is no vendor
 * claim to consolidate and the receipt stays in the payload.
 *
 * Task, Responses, FindAll and Monitor are not exposed: they are async
 * research jobs priced per processor tier (up to $2.40 a run).
 */
export default defineProvider({
    name: "parallel",
    meta: {
        displayName: "Parallel",
        summary:
            "Live web, flight, hotel, place, shopping and image search for AI agents.",
        description: "Search the live web and read pages as LLM-ready " +
            "excerpts, find flights with fares, hotels and vacation rentals " +
            "with nightly rates per seller, local places with opening hours, " +
            "products with store prices, and images. Also finds people and " +
            "companies from a plain-English description, and answers typed " +
            "yes/no, choice and score questions from live web evidence.",
        homepageUrl: "https://parallel.ai",
        docsUrl: "https://docs.parallel.ai",
        categories: ["web-search", "flights", "hotels", "maps"],
    },
    auth: { inject: presets.auth.header("x-api-key") },
    request: { baseUrl: "https://api.parallel.ai" },
    timeouts: { requestMs: 60_000, runMs: 70_000 },
    usage: {
        credits: { default: { label: "US dollars" } },
    },
    output: {
        /** Two envelopes: the auth gateway answers `{code, message}`, the
         *  API itself `{type: "error", error: {ref_id, message}}`. */
        fromError: ({ data, utils }) => {
            const message =
                utils.json.optionalGet(data.output, "$.error.message") ??
                    utils.json.optionalGet(data.output, "$.message");
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "Parallel API error",
                raw: data.output,
            };
        },
    },
});
