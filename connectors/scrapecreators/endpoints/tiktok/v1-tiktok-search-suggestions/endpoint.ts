// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators TikTok: Search Suggestions",
        summary:
            "Gets the autocomplete suggestions TikTok shows while someone is typing in search.",
        description:
            "Gets the autocomplete suggestions TikTok shows while someone is typing in search. Returns `suggestions`, a clean array of suggested search terms and the most useful metadata for each suggestion.",
        docsUrl: "https://docs.scrapecreators.com/v1/tiktok/search/suggestions",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/v1/tiktok/search/suggestions" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
