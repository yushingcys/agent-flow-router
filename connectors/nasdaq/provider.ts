import { defineProvider, presets, UsageModelKind } from "@shared/core";

/**
 * Nasdaq Data Link (data.nasdaq.com, formerly Quandl) - Nasdaq's official
 * data API: tables and time series from Nasdaq and other publishers.
 * Synchronous GETs of `https://data.nasdaq.com/api/v3`.
 *
 * Source: docs.data.nasdaq.com usage and parameter pages (public web
 * archive copies of 2021-09-27, because the live docs need a browser),
 * cross-checked with Nasdaq's own client github.com/Nasdaq/data-link-python
 * (read 2026-12-25), which sends the key as `X-Api-Token`. The documented
 * `api_key` query parameter would put it in the url.
 *
 * Billing: the API key is free and calls carry no price. Publishers sell
 * access to premium tables and series as subscriptions on the account.
 * The pool counts calls against the key's rate limit.
 *
 * TERMS: each publisher licenses its own data. Check a table's license
 * before serving it to others from a shared key.
 */
export default defineProvider({
    name: "nasdaq",
    meta: {
        displayName: "Nasdaq Data Link",
        summary:
            "Financial and economic tables and time series from Nasdaq Data Link.",
        description: "Read rows from any Nasdaq Data Link table or time " +
            "series your account can open: filter tables by column, slice " +
            "series by date, change their frequency, and read what a table " +
            "contains before you query it.",
        homepageUrl: "https://data.nasdaq.com",
        docsUrl: "https://docs.data.nasdaq.com",
        categories: ["financial-data", "equities"],
        notes: [
            "This is Nasdaq's data library, not the nasdaq.com website: it " +
            "has no live quotes or stock screener.",
            "Codes come from data.nasdaq.com. Premium tables and series " +
            "answer 403 unless the account subscribes to them.",
        ],
    },
    auth: { inject: presets.auth.header("X-Api-Token") },
    request: {
        baseUrl: "https://data.nasdaq.com/api/v3",
        headers: { Accept: "application/json" },
    },
    timeouts: { requestMs: 60_000, runMs: 70_000 },
    usage: {
        credits: { default: { label: "Nasdaq Data Link calls" } },
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "call",
            consumes: { credit: "default", amount: 1 },
        },
    },
    output: {
        /** Errors are `{quandl_error: {code, message}}`. */
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(
                data.output,
                "$.quandl_error.message",
            );
            const code = utils.json.optionalGet(
                data.output,
                "$.quandl_error.code",
            );
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "Nasdaq Data Link API error",
                ...(typeof code === "string" ? { error_code: code } : {}),
                raw: data.output,
            };
        },
    },
});
