import { defineEndpoint } from "@shared/core";
import { zRatiosQueryParams } from "./schema/inputs.ts";

/** GET /stable/ratios — valuation, profitability, liquidity, and leverage ratios. */
export default defineEndpoint({
    meta: {
        displayName: "Financial Ratios",
        summary:
            "Key valuation and profitability ratios: P/E, P/S, P/B, gross/operating/net margins, ROE, ROA, and leverage.",
        description:
            "Retrieve fundamental financial ratios for a public company from " +
            "FMP's Stable API: gross, operating, and net profit margins, " +
            "price-to-earnings, price-to-sales, price-to-book, enterprise value " +
            "multiples, return on equity, return on assets, current ratio, and " +
            "debt-to-equity across annual or quarterly periods.",
        docsUrl:
            "https://site.financialmodelingprep.com/developer/docs/stable/ratios",
        categories: ["equities", "financial-data"],
        notes: [
            "Annual ratios for US companies are available on Starter/Basic plans; " +
            "quarterly ratios and international tickers require higher paid FMP plans.",
        ],
    },
    endpoint: "/ratios",
    request: { method: "GET", path: "/ratios" },
    input: { schema: { queryParams: zRatiosQueryParams } },
});
