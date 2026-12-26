import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /ownership/insider */
export default defineEndpoint({
    meta: {
        displayName: "List Insider Trades",
        summary: "List insider stock purchases and sales from SEC filings.",
        description:
            "Open-market buys (code P) and sales (code S) by company insiders, " +
            "by ticker or market-wide, newest filing first. History starts in " +
            "June 2020.",
        categories: ["equities", "government-data"],
        notes: [
            "`from` and `to` filter on the filing date.",
            "Without `from` only the last 365 days are returned.",
        ],
    },
    request: { method: "GET", path: "/ownership/insider" },
    input: { schema: { queryParams: zQueryParams } },
});
