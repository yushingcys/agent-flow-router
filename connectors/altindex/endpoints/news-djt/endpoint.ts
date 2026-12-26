import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /news/djt */
export default defineEndpoint({
    meta: {
        displayName: "List Presidential Truth Social Posts",
        summary:
            "List the US President's Truth Social posts with a market-impact " +
            "flag.",
        description:
            "Posts, newest first, each classified by whether it is likely to " +
            "move the stock market, with an AI explanation for those that are.",
        categories: ["truthsocial", "equities"],
        notes: [
            "Posts are not linked to tickers.",
            "Without `from` only the last 365 days are returned.",
        ],
    },
    request: { method: "GET", path: "/news/djt" },
    input: { schema: { queryParams: zQueryParams } },
});
