import { defineEndpoint, Unit, UsageModelKind } from "@shared/core";
import { zBody } from "./schema/inputs.ts";

/** POST /v1/do - capability `hacker-news-search`, EUR 0.02. */
export default defineEndpoint({
    meta: {
        displayName: "Hacker News Search",
        summary:
            "Search Hacker News stories and comments: title, link, points, author, comment count, date and text, by relevance or date.",
        description:
            "Search Hacker News stories and comments: title, link, points, author, comment count, date and text, by relevance or date. Source: Hacker News Search API (Algolia).",
        categories: ["hackernews"],
    },
    endpoint: "/x402/v2/hacker-news-search",
    request: { method: "POST", path: "/v1/do" },
    input: {
        schema: { body: zBody },
        toRequest: ({ data }) => ({
            body: {
                capability_slug: "hacker-news-search",
                inputs: data.input.body ?? {},
                max_price_cents: 2,
                timeout_seconds: 60,
            },
        }),
    },
    usage: {
        model: {
            kind: UsageModelKind.PER_UNIT,
            unit: Unit.RESULT,
            label: "charged run",
            consumes: { credit: "default", amount: 0.02 },
        },
    },
});
