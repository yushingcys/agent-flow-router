// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Snapchat: Spotlight Comments by Link",
        summary:
            "Fetches public comments from Snapchat's Spotlight comments API by URL.",
        description:
            "Fetches public comments from Snapchat's Spotlight comments API by URL. Returns the snap id, comments, a cursor for the next page, and hasMore. Pass the returned cursor back as the cursor param to load more comments.",
        docsUrl:
            "https://docs.scrapecreators.com/v1/snapchat/spotlight/comments",
        categories: ["snapchat"],
    },
    request: { method: "GET", path: "/v1/snapchat/spotlight/comments" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
