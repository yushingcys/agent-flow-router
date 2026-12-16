import { defineProvider, UsageModelKind } from "@shared/core";

/**
 * Financial Modeling Prep (FMP) Stable API (`https://financialmodelingprep.com/stable`) —
 * public-company fundamentals, income statements, financial ratios, and
 * earnings call transcripts.
 *
 * Authentication: `apikey` query parameter (`FMP_API_KEY` or
 * `FMP_CREDENTIALS_API_KEY`). Note: when recording live fixtures with
 * `deno task record`, scrub `apikey` from recorded URLs.
 *
 * Plan tiers: Basic (free, 250 calls/day, 5yr annual US coverage), Starter
 * ($29/mo, 300 req/min), Premium ($69/mo, 750 req/min), Ultimate ($139/mo,
 * required for earnings call transcripts and full global/intraday access).
 * Metered as 1 API call (`default` pool) per successful response.
 */
export default defineProvider({
    name: "fmp",
    meta: {
        displayName: "Financial Modeling Prep",
        summary:
            "Public company financial data: company profiles, income statements, financial ratios, and earnings call transcripts.",
        description:
            "Query Financial Modeling Prep's Stable API (`financialmodelingprep.com/stable`) " +
            "for public-market fundamentals and competitive benchmarking: " +
            "company profiles (market cap, sector, CEO, description, price), " +
            "historical annual and quarterly income statements, valuation and " +
            "profitability ratios (P/E, EV/EBITDA, margins, ROE), and full " +
            "earnings call transcripts.",
        homepageUrl: "https://financialmodelingprep.com",
        docsUrl: "https://site.financialmodelingprep.com/developer/docs/stable",
        categories: ["equities", "financial-data"],
        notes: [
            "Authenticates with the `apikey` query parameter.",
            "Plan gating: Basic/Free tier covers 5 years of annual US fundamentals " +
            "(250 calls/day); quarterly history, extended international coverage, " +
            "and `fmp#earning-call-transcript` require higher paid FMP plans " +
            "(Ultimate for transcripts) and return HTTP 402/403 when gated.",
            "Failed requests and plan-gated 402/403 responses settle at $0.",
        ],
    },
    auth: {
        inject: ({ data }) => ({
            ...data.request,
            query: { ...data.request.query, apikey: [data.params.apiKey] },
        }),
    },
    request: {
        baseUrl: "https://financialmodelingprep.com/stable",
        headers: { Accept: "application/json" },
    },
    timeouts: { requestMs: 30_000, runMs: 30_000 },
    usage: {
        credits: {
            default: {
                label: "FMP API calls",
                description:
                    "Financial Modeling Prep Stable API calls (~$0.002/call amortized).",
            },
        },
        model: {
            kind: UsageModelKind.PER_CALL,
            label: "API call",
            consumes: { credit: "default", amount: 1 },
        },
    },
    output: {
        fromError: ({ data, utils }) => {
            const raw = data.output;
            const errMsg = raw !== null &&
                    typeof raw === "object" &&
                    !Array.isArray(raw) &&
                    typeof raw["Error Message"] === "string"
                ? raw["Error Message"]
                : undefined;
            const msg = utils.json.optionalGet(raw, "$.message");
            const text = typeof errMsg === "string" && errMsg !== ""
                ? errMsg
                : typeof msg === "string" && msg !== ""
                ? msg
                : typeof raw === "string" && raw !== ""
                ? raw
                : "Financial Modeling Prep API error";
            return { message: text, raw };
        },
    },
});
