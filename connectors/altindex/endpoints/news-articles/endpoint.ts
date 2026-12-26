import { defineEndpoint } from "@shared/core";
import { zQueryParams } from "./schema/inputs.ts";

/** GET /news/articles */
export default defineEndpoint({
    meta: {
        displayName: "List Stock News",
        summary:
            "List news articles about a stock with source, link and relevance.",
        description:
            "Headlines, newest first, filtered to articles that are really " +
            "about the company.",
        categories: ["equities", "news-search"],
        notes: [
            "Filters can shorten a page: keep going until `next_cursor` is " +
            "null.",
            "Without `from` only the last 365 days are returned.",
        ],
    },
    request: { method: "GET", path: "/news/articles" },
    input: { schema: { queryParams: zQueryParams } },
});
