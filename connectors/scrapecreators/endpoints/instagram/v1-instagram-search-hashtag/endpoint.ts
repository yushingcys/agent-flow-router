// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Instagram: Search Hashtag Posts",
        summary:
            "Use this when you know the exact hashtag and want Google-indexed public Instagram posts or reels, optional date filters, and pagination.",
        description:
            "Use this when you know the exact hashtag and want Google-indexed public Instagram posts or reels, optional date filters, and pagination. It returns post details such as caption, engagement, owner, and post time. Results are best-effort and not a complete Instagram-native hashtag feed. For an Instagram-curated topic page with generated context and suggested terms, use /v1/instagram/search/popular. Pass media_type=reels to only return reels. Cursors are limited to pages 1 through 11; cursor 12 or greater returns a 400 response.",
        docsUrl: "https://docs.scrapecreators.com/v1/instagram/search/hashtag",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v1/instagram/search/hashtag" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
