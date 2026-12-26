import { defineProvider, presets } from "@shared/core";

/**
 * Fiber AI (fiber.ai) - live LinkedIn reads, people and company matching,
 * natural-language search, contact lookup and reverse email lookup, against
 * `https://api.fiber.ai/v1` (OpenAPI 1.52.0 at api.fiber.ai/openapi.json,
 * read 2026-12-25). Every endpoint is one synchronous exchange.
 *
 * AUTH: the spec lists `apiKey` as a body field; the API's own docs accept the
 * `x-api-key` header as well, with a body value taking precedence. The key
 * travels in the header here and the strict input schemas refuse a
 * caller-sent `apiKey`.
 *
 * BILLING: one pool of Fiber credits (fiber.ai/pricing.md; each operation's
 * `x-credit-cost` in the spec). Every response reports its own draw in
 * `chargeInfo`, which the vendor calls authoritative: `consolidate` claims
 * `creditsCharged` and drops the whole block, since its low-credit alert is
 * OUR account's balance and top-up link.
 *
 * Fiber's spec covers far more (audiences, trackers, exclusion lists, other
 * social networks); those are account-scoped workflows or already covered by
 * other connectors.
 */
export default defineProvider({
    name: "fiber",
    meta: {
        displayName: "Fiber AI",
        summary:
            "Live LinkedIn profiles and company pages, people and company search, emails and phones.",
        description: "Fiber AI - B2B people and company data for agents: " +
            "read a LinkedIn profile or company page live, match a person " +
            "or company from whatever you know about them, search both in " +
            "plain language, find a person's email or phone, and find the " +
            "LinkedIn profile behind an email address.",
        homepageUrl: "https://fiber.ai",
        docsUrl: "https://docs.fiber.ai",
        categories: ["people-enrichment", "company-enrichment"],
        notes: [
            "Credit amounts are Fiber's default prices; the response's own " +
            "charge settles the bill.",
        ],
    },
    auth: { inject: presets.auth.header("x-api-key") },
    request: { baseUrl: "https://api.fiber.ai/v1" },
    // the vendor recommends at least 60s for lookups; contact lookup sets 120s
    timeouts: { requestMs: 60_000, runMs: 65_000 },
    usage: {
        credits: { default: { label: "Fiber credits" } },
        /** `chargeInfo.creditsCharged` is absent when the call was free. */
        consolidate: ({ data, utils }) => {
            const charge = utils.json.pluck(data.output, "$.chargeInfo");
            const spent = utils.json.optionalNum(
                data.output,
                "$.chargeInfo.creditsCharged",
            );
            return {
                credits: {
                    ...(spent !== undefined ? { default: spent } : {}),
                },
                output: charge.rest,
            };
        },
    },
    output: {
        /** Errors are `{message, ...}`; a 402 adds `outOfCreditsAlert`, which
         *  carries OUR balance and top-up link and is dropped. */
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(data.output, "$.message");
            const alert = utils.json.pluck(
                data.output,
                "$.outOfCreditsAlert",
            );
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "Fiber API error",
                raw: utils.json.pluck(alert.rest, "$.chargeInfo").rest,
            };
        },
    },
});
