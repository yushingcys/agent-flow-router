// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Hacker News Search",
        summary:
            "Search Hacker News by keyword - matching stories with title, link, author, points, and comment count as clean JSON.",
        description:
            'Search Hacker News by keyword - matching stories with title, link, author, points, and comment count as clean JSON. Set tags to "comment" to search comments instead, and add text to requireFields to be sure each result carries the comment\'s text and the title of the story it was posted on. For every comment on one story, use hackernews.story_comments.',
        docsUrl: "https://getanyapi.com/api/hackernews/search",
        categories: ["hackernews"],
    },
    endpoint: "/hackernews.search",
    request: { method: "POST", path: "/v1/run/hackernews.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0015 },
            label: "request",
        },
    },
});
