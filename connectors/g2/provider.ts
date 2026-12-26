import { defineProvider, presets, UsageModelKind } from "@shared/core";

/**
 * G2 (g2.com) - software products, ratings, reviews and categories from the
 * official G2 API v2 (`https://data.g2.com/api/v2`, OpenAPI at
 * data.g2.com/openapi/v2.yaml, read 2026-12-25), auth `Authorization: Bearer
 * <API token>`. Synchronous JSON:API reads.
 *
 * Only reads that accept an API token are carried. Buyer intent, market
 * signals, reports, vendor-side edits and anything that needs a G2 user's
 * OAuth grant are account-scoped and left out.
 *
 * BILLING: a licensed subscription. No response reports a cost, so every
 * successful request counts as one call against the `default` pool; the
 * broker card prices it.
 */
export default defineProvider({
    name: "g2",
    meta: {
        displayName: "G2",
        summary:
            "G2 software products, ratings, pricing, reviews, competitors and categories.",
        description: "G2 - the software review marketplace: search " +
            "software products by name, domain, vendor or category, read a " +
            "product's profile, pricing tiers and satisfaction ratings, " +
            "read its user reviews, list its competitors, and browse G2's " +
            "category taxonomy.",
        homepageUrl: "https://www.g2.com",
        docsUrl: "https://data.g2.com/api/v2/docs/index.html",
        categories: ["software-reviews"],
        notes: [
            "Responses are JSON:API: records in data, related records in " +
            "included, paging links in links.",
            "A product is addressed by its G2 UUID or its slug (the last " +
            "part of its g2.com/products/ URL).",
            "What a token can read depends on the scopes and data licence " +
            "G2 granted it; anything else answers 403.",
        ],
    },
    auth: { inject: presets.auth.bearer() },
    request: { baseUrl: "https://data.g2.com/api/v2" },
    timeouts: { requestMs: 30_000, runMs: 35_000 },
    usage: {
        credits: { default: { label: "G2 API requests" } },
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "request",
            consumes: { credit: "default", amount: 1 },
        },
    },
    output: {
        /** JSON:API errors: `{errors: [{status, code?, title}]}`. */
        fromError: ({ data, utils }) => {
            const title = utils.json.optionalGet(
                data.output,
                "$.errors[0].title",
            );
            const code = utils.json.optionalGet(
                data.output,
                "$.errors[0].code",
            );
            return {
                message: typeof title === "string" && title !== ""
                    ? title
                    : "G2 API error",
                ...(typeof code === "string" ? { error_code: code } : {}),
                raw: data.output,
            };
        },
    },
});
