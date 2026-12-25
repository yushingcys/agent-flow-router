import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /social/mentions */
export default defineEndpoint({
    meta: {
        displayName: "Track Stock Mentions",
        summary: "Count a stock's daily mentions on Reddit, Stocktwits, X or " +
            "Wikipedia.",
        description:
            "Daily discussion volume for a ticker. Wikipedia counts pageviews.",
        categories: ["equities"],
        notes: [
            "X history starts on 2025-09-24. Wikipedia covers about a fifth of " +
            "the universe.",
        ],
    },
    request: { method: "GET", path: "/social/mentions" },
    input: { schema: { queryParams: zQueryParams } },
});
