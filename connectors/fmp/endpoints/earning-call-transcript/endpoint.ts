import { defineEndpoint } from "@shared/core";
import { zTranscriptQueryParams } from "./schema/inputs.ts";

/** GET /stable/earning-call-transcript — full earnings call transcript (Ultimate tier). */
export default defineEndpoint({
    meta: {
        displayName: "Earnings Call Transcript",
        summary:
            "Full corporate earnings call transcript (prepared remarks and analyst Q&A) for a ticker, year, and quarter.",
        description:
            "Retrieve the complete text transcript of a public company's " +
            "quarterly earnings call from FMP's Stable API, including " +
            "executive prepared remarks and analyst Q&A. Useful for extracting " +
            "management guidance, competitive commentary, and strategic KPIs.",
        docsUrl:
            "https://site.financialmodelingprep.com/developer/docs/stable/earnings-transcript",
        categories: ["equities", "financial-data"],
        notes: [
            "Paid-tier gated: requires FMP's Ultimate plan (returns HTTP 402/403 on Basic, Starter, or Premium API keys and settles at $0).",
        ],
    },
    endpoint: "/earning-call-transcript",
    request: { method: "GET", path: "/earning-call-transcript" },
    input: { schema: { queryParams: zTranscriptQueryParams } },
});
