import { defineEndpoint } from "@shared/core";
import { zIncomeStatementQueryParams } from "./schema/inputs.ts";

/** GET /stable/income-statement — historical revenue, margins, EBITDA, net income, EPS. */
export default defineEndpoint({
    meta: {
        displayName: "Income Statement",
        summary:
            "Historical annual or quarterly income statements: revenue, gross profit, operating income, EBITDA, net income, and EPS.",
        description:
            "Fetch structured historical income statements for a public company " +
            "from FMP's Stable API: revenue, cost of revenue, gross profit, R&D " +
            "and SG&A expenses, operating income, EBITDA, net income, diluted " +
            "EPS, and weighted average shares across annual or quarterly periods.",
        docsUrl:
            "https://site.financialmodelingprep.com/developer/docs/stable/income-statement",
        categories: ["equities", "financial-data"],
        notes: [
            "Basic/Free FMP keys cover up to 5 years of annual US statements; " +
            "quarterly statements (`period: 'quarter'`) and deep history require a paid FMP tier (Starter/Premium).",
        ],
    },
    endpoint: "/income-statement",
    request: { method: "GET", path: "/income-statement" },
    input: { schema: { queryParams: zIncomeStatementQueryParams } },
});
