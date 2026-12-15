// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Instagram: Search Instagram",
        summary: "This route first tries Instagram's anonymous native search.",
        description:
            "This route first tries Instagram's anonymous native search. If that fails, it uses Google-indexed public results and returns source: google. Users, hashtags, places, and keyword suggestions depend on the query and available source; any of these arrays can be empty. In the Google fallback, native user IDs, verification status, and profile photos are null, and rank_token is null. The response fields are returned at the top level, not inside data. The example is a live Google-fallback response with an illustrative credit balance. It returns one page and does not return posts. For Instagram-curated topic posts, use /v1/instagram/search/popular. For profile-only results, use /v1/instagram/search/profiles.",
        docsUrl: "https://docs.scrapecreators.com/v1/instagram/search",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v1/instagram/search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
