// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Threads: Search by Keyword",
        summary:
            "Searches Threads for posts matching a keyword, returning up to 10 results with caption text, like_count, reshare_count, direct_reply_count, user info, and image_versions2.",
        description:
            "Searches Threads for posts matching a keyword, returning up to 10 results with caption text, like_count, reshare_count, direct_reply_count, user info, and image_versions2. Supports a trim option. Threads no longer exposes date filters publicly, so date filtering is no longer supported. Only 10 results are returned per request due to public API limitations.",
        docsUrl: "https://docs.scrapecreators.com/v1/threads/search",
        categories: ["threads"],
    },
    request: { method: "GET", path: "/v1/threads/search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
