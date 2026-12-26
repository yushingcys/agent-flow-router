import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /ownership/congress */
export default defineEndpoint({
    meta: {
        displayName: "List Congress Stock Trades",
        summary:
            "List US Congress members' stock trades by ticker, member or " +
            "market-wide.",
        description:
            "Trades disclosed under the STOCK Act, newest filing first, with " +
            "the disclosed dollar bracket and a link to the report. History " +
            "starts in September 2021.",
        categories: ["equities", "government-data"],
        notes: [
            "Amounts are brackets: `amount_estimate_usd` is usually the " +
            "midpoint, not an exact figure.",
            "`from` and `to` filter on the filing date.",
            "Without `from` only the last 365 days are returned.",
        ],
    },
    request: { method: "GET", path: "/ownership/congress" },
    input: { schema: { queryParams: zQueryParams } },
});
