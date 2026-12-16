import { defineEndpoint } from "@shared/core";
import { zBrandTickerPathParams } from "./schema/inputs.ts";

/** GET /v2/brands/ticker/{ticker} — brand kit by stock ticker (1 credit). */
export default defineEndpoint({
    meta: {
        displayName: "Get Brand by Ticker",
        summary:
            "Full brand kit (logos, colors, fonts) and firmographics for a public stock ticker.",
        description:
            "Retrieve a public company's Brandfetch profile directly from its " +
            "stock ticker symbol (e.g. `AAPL`, `MSFT`, `NVDA`): official logos, " +
            "color palettes, fonts, social links, domain, and firmographic " +
            "metadata. Pairs with financial filings and equity comps tables in " +
            "pitch decks.",
        docsUrl: "https://docs.brandfetch.com/reference/brand-api",
        categories: ["company-enrichment", "domain-intelligence"],
        notes: [
            "Consumes 1 Brandfetch API credit per successful lookup.",
            "Returns 404 if the ticker is unknown or unmapped.",
        ],
    },
    endpoint: "/v2/brands/ticker/{ticker}",
    request: { method: "GET", path: "/v2/brands/ticker/{ticker}" },
    input: { schema: { pathParams: zBrandTickerPathParams } },
});
