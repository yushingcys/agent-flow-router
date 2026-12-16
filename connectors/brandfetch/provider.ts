import { defineProvider, presets, UsageModelKind } from "@shared/core";

/**
 * Brandfetch API v2 (brandfetch.com / docs.brandfetch.com) — brand assets
 * and firmographic enrichment: logos (SVG/PNG/WebP), color palettes,
 * typography/fonts, banner imagery, social links, and company metadata.
 *
 * Authentication: server-side `Authorization: Bearer <BRANDFETCH_API_KEY>`.
 *
 * Billing: one credit pool `default` representing Brand API calls
 * (Growth tier: ~$99 / 2,500 calls = $0.04/call). Brand lookup endpoints
 * draw 1 credit per successful response; Brand Search (`/v2/search/{name}`)
 * is free on Brandfetch's API and uses `UsageModelKind.FREE`.
 */
export default defineProvider({
    name: "brandfetch",
    meta: {
        displayName: "Brandfetch",
        summary:
            "Brand assets and firmographics: logos, color palettes, fonts, social links, and company metadata by domain or ticker.",
        description:
            "Retrieve structured brand kits and firmographic profiles " +
            "from Brandfetch API v2 — high-resolution logos (icon, symbol, " +
            "wordmark in SVG/PNG/WebP), brand color palettes (hex, type, " +
            "brightness), typography/fonts, banners, social links, and " +
            "company metadata (industry, employee count, founding year, " +
            "headquarters) by domain, stock ticker, or brand name search.",
        homepageUrl: "https://brandfetch.com",
        docsUrl: "https://docs.brandfetch.com",
        categories: ["company-enrichment", "domain-intelligence"],
        notes: [
            "Brand lookups (`/v2/brands/{domain}` and `/v2/brands/ticker/{ticker}`) " +
            "consume 1 Brandfetch API credit per successful response.",
            "Brand search (`/v2/search/{name}`) is free on Brandfetch's API.",
            "Errors return `{ message, error, docs }` (e.g. 401 `authorization_required`, " +
            "404 `brand_not_found`, 429 `quota_exceeded`) and settle at $0.",
        ],
    },
    auth: { inject: presets.auth.bearer() },
    request: {
        baseUrl: "https://api.brandfetch.io",
        headers: { Accept: "application/json" },
    },
    timeouts: { requestMs: 30_000, runMs: 30_000 },
    usage: {
        credits: {
            default: {
                label: "Brandfetch API calls",
                description:
                    "Brandfetch Brand API credits (~$0.04 per brand lookup on paid tiers).",
            },
        },
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "brand lookup",
            consumes: { credit: "default", amount: 1 },
        },
    },
    output: {
        fromError: ({ data, utils }) => {
            const message = utils.json.optionalGet(data.output, "$.message");
            const code = utils.json.optionalGet(data.output, "$.error");
            return {
                message: typeof message === "string" && message !== ""
                    ? message
                    : "Brandfetch API error",
                ...(typeof code === "string" && code !== "" ? { code } : {}),
                raw: data.output,
            };
        },
    },
});
