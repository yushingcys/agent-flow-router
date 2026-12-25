import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `sec-edgar-filings`, EUR 0.03. */
export default defineEndpoint({
    meta: {
        displayName: "SEC EDGAR Filings",
        summary:
            "List a US listed company's SEC filings by ticker, CIK or company name, filtered by form type and date, with accession numbers, document links and SIC code.",
        description:
            "List a US listed company's SEC filings by ticker, CIK or company name, filtered by form type and date, with accession numbers, document links and SIC code. Source: U.S. Securities and Exchange Commission EDGAR.",
        categories: ["financial-data"],
        notes: ["Provide at least one of: `ticker`, `cik`, `company_name`."],
    },
    endpoint: "/x402/v2/sec-edgar-filings",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "sec-edgar-filings",
                inputs: data.input.body ?? {},
                max_price_cents: 3,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.03 },
        },
    },
});
