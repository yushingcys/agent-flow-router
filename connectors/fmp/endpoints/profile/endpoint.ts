import { defineEndpoint } from "@shared/core";
import { zProfileQueryParams } from "./schema/inputs.ts";

/** GET /stable/profile — public company profile and valuation snapshot. */
export default defineEndpoint({
    meta: {
        displayName: "Company Profile",
        summary:
            "Public company profile: price, market cap, CEO, sector, industry, employees, and description.",
        description:
            "Retrieve a comprehensive public-company profile for a stock ticker " +
            "from FMP's Stable API: current share price, market capitalization, " +
            "52-week range, beta, average volume, CEO, full-time employee count, " +
            "sector, industry, exchange, IPO date, headquarters, website, and " +
            "business description.",
        docsUrl:
            "https://site.financialmodelingprep.com/developer/docs/stable/profile-symbol",
        categories: ["equities", "financial-data", "company-enrichment"],
        notes: [
            "Available on all FMP plans (Basic/Free keys are limited to US tickers and 250 calls/day).",
        ],
    },
    endpoint: "/profile",
    request: { method: "GET", path: "/profile" },
    input: { schema: { queryParams: zProfileQueryParams } },
});
