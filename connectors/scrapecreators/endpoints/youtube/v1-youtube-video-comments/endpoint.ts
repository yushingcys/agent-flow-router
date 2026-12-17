// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators YouTube: Comments",
        summary:
            "Fetches comments and replies from a YouTube video, including each comment's text content, author details, like count, reply count, and publish date.",
        description:
            "Fetches comments and replies from a YouTube video, including each comment's text content, author details, like count, reply count, and publish date. `publishedTime` is a best-effort ISO timestamp calculated from YouTube's relative label, not an exact source timestamp. Supports ordering by top or newest, and paginating with continuationToken. Limited to approximately 1,000 top comments or 7,000 newest comments.",
        docsUrl: "https://docs.scrapecreators.com/v1/youtube/video/comments",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/v1/youtube/video/comments" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
