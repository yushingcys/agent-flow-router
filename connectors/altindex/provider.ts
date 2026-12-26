import { defineProvider, presets, UsageModelKind } from "@shared/core";

/**
 * AltIndex (altindex.com) - alternative data on about 3,000 US-listed
 * stocks, ETFs and crypto. Synchronous GETs of the v2 REST API at
 * `https://v2.api.altindex.com/api`, auth `X-API-Key: v2_...`.
 *
 * RATE CARD (altindex.com/pricing and developers.altindex.com/v2, read
 * 2026-12-25): flat monthly plans with a daily request budget - Hobbyist
 * $19 for 250 a day, Developer $79 for 1,000, Research $199 for 10,000.
 * There is no per-request price, so the pool counts requests. A batch of
 * tickers is one request. Plans also cap the history window (30 days, 2
 * years, full) and tickers per call (1, 1, 50).
 *
 * TERMS: self-serve plans cover internal use. The pricing page lists
 * "Redistribution licensing" under Enterprise only, so serving this from a
 * shared key needs that license. Bring your own key otherwise.
 */
export default defineProvider({
    name: "altindex",
    meta: {
        displayName: "AltIndex",
        summary:
            "Alternative stock data: social buzz, hiring, news, insider and Congress trades.",
        description: "Signals on about 3,000 US-listed stocks, ETFs and " +
            "crypto beyond price: mentions and sentiment on Reddit, " +
            "Stocktwits and X, follower counts, open jobs and headcount, " +
            "Glassdoor ratings, news volume, insider and congressional " +
            "trades, detected company events, and a daily score with a " +
            "model price.",
        homepageUrl: "https://altindex.com",
        docsUrl: "https://developers.altindex.com/v2/reference",
        categories: ["equities"],
        notes: [
            "Scores, model prices and analysis are model output, not " +
            "investment advice.",
            "A day with no data has no row. It is never reported as 0.",
            "Values can be revised in place, so a past series can change.",
        ],
    },
    auth: { inject: presets.auth.header("X-API-Key") },
    request: { baseUrl: "https://v2.api.altindex.com/api" },
    timeouts: { requestMs: 30_000, runMs: 40_000 },
    usage: {
        credits: {
            default: {
                label: "AltIndex API requests",
                description: "Requests against the plan's daily budget.",
            },
        },
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "API request",
            consumes: { credit: "default", amount: 1 },
        },
    },
    output: {
        /** Every non-2xx is `{error: {code, message, request_id}}`. */
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(
                data.output,
                "$.error.message",
            );
            const code = utils.json.optionalGet(data.output, "$.error.code");
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "AltIndex API error",
                ...(typeof code === "string" ? { error_code: code } : {}),
                raw: data.output,
            };
        },
    },
});
