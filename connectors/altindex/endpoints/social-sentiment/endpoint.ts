import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /social/sentiment */
export default defineEndpoint({
    meta: {
        displayName: "Track Stock Sentiment",
        summary:
            "Get a stock's daily sentiment, 0 to 100, on Reddit, Stocktwits or " +
            "X.",
        description:
            "Investor mood per day on one scale for every platform, where 50 is " +
            "neutral.",
        categories: ["equities"],
        notes: [
            "Coverage is about 47% of stocks on Stocktwits and about 17% on " +
            "Reddit and X.",
        ],
    },
    request: { method: "GET", path: "/social/sentiment" },
    input: { schema: { queryParams: zQueryParams } },
});
