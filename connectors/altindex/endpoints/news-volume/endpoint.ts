import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /news/volume */
export default defineEndpoint({
    meta: {
        displayName: "Count Daily News Mentions",
        summary: "Count how many news mentions a stock had each day.",
        description:
            "Breadth of press coverage per day across the sources AltIndex " +
            "monitors.",
        categories: ["equities", "news-search"],
        notes: [
            "It does not match the number of rows altindex#news/articles " +
            "returns for a day.",
        ],
    },
    request: { method: "GET", path: "/news/volume" },
    input: { schema: { queryParams: zQueryParams } },
});
