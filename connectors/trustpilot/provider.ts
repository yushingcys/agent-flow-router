import { defineProvider, presets, UsageModelKind } from "@shared/core";

/**
 * Trustpilot (trustpilot.com) - business profiles, TrustScores and consumer
 * reviews from the official Data Solutions API
 * (`https://datasolutions.trustpilot.com/v1`, reference at
 * developers.trustpilot.com/data-solutions-api, read 2026-12-25), auth the
 * `apikey` header. Six synchronous GET endpoints over every domain on
 * Trustpilot, not only the key owner's.
 *
 * The older `api.trustpilot.com` API is a different product for a business's
 * own profile and is not used here.
 *
 * BILLING: a licensed subscription. No response reports a cost, so every
 * successful request counts as one call against the `default` pool; the
 * broker card prices it.
 */
export default defineProvider({
    name: "trustpilot",
    meta: {
        displayName: "Trustpilot",
        summary:
            "Trustpilot business profiles, TrustScores, categories and consumer reviews.",
        description: "Trustpilot Data Solutions - look up any business on " +
            "Trustpilot by name, domain, category or country, read its " +
            "TrustScore, star rating and review breakdown, and read its " +
            "consumer reviews in full.",
        homepageUrl: "https://www.trustpilot.com",
        docsUrl: "https://developers.trustpilot.com/data-solutions-api/",
        categories: ["company-reviews"],
        notes: [
            "Every business is addressed by its Business Unit ID: find it " +
            "with /business-units/search (partial name or domain) or " +
            "/business-units (exact domain). IDs do not change.",
            "Trustpilot asks that displayed review data be refreshed every " +
            "24 hours.",
            "Keep under 833 calls per 5 minutes; beyond the limit the API " +
            "answers 429.",
        ],
    },
    auth: { inject: presets.auth.header("apikey") },
    request: {
        baseUrl: "https://datasolutions.trustpilot.com/v1",
        headers: { Accept: "application/json" },
    },
    timeouts: { requestMs: 30_000, runMs: 35_000 },
    usage: {
        credits: { default: { label: "Trustpilot API requests" } },
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "request",
            consumes: { credit: "default", amount: 1 },
        },
    },
    output: {
        /** The reference documents error statuses but no body shape. */
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(data.output, "$.message");
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "Trustpilot API error",
                raw: data.output,
            };
        },
    },
});
