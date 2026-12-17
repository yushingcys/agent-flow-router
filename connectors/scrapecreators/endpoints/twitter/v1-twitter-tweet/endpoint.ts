// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators X (Twitter): Tweet Details",
        summary:
            "Retrieves detailed information about a specific tweet by URL, including the author's profile and engagement metrics.",
        description:
            "Retrieves detailed information about a specific tweet by URL, including the author's profile and engagement metrics. Returns rest_id, full_text, views count, favorite_count, retweet_count, reply_count, bookmark_count, quote_count, created_at, source, and media entities. Supports a trim parameter for a lighter response.",
        docsUrl: "https://docs.scrapecreators.com/v1/twitter/tweet",
        categories: ["twitter"],
    },
    request: { method: "GET", path: "/v1/twitter/tweet" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
