// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Instagram: Posts",
        summary:
            "Returns a paginated feed of a user's public Instagram posts, including reels, photos, videos, and carousels.",
        description:
            'Returns a paginated feed of a user\'s public Instagram posts, including reels, photos, videos, and carousels. Each item includes media type, shortcode, caption text, like count, comment count, play count, video URLs, image URLs, tagged users, and the published time in `items[].created_at` as an ISO 8601 UTC date. When supplied by Instagram, the media-level `fbid` is also returned. The original Unix timestamp remains available in `items[].taken_at`. Play counts reflect Instagram-only views and exclude cross-posted Facebook views. Supports cursor-based pagination via next_max_id for scrolling through the full timeline. ### Profile access errors These confirmed handle-resolution states on /v1/instagram/user/posts and /v2/instagram/user/posts return success=true even with HTTP 403/404. A confirmed state is a completed lookup, not a scraper failure. This approved boolean correction does not change status codes, messages, fields, or zero-credit billing. Actual retrieval failures remain success=false. Preserve each endpoint\'s response contract; see the [response-contract changelog](/#response-contract-changelog). A confirmed age gate returns HTTP 403, age_restricted=true, and zero credits. Unlike /v1/instagram/profile, these routes do not include handle or userId in this error response: ```json { "success": true, "credits_remaining": 100, "credits_charged": 0, "age_restricted": true, "error": "forbidden", "errorStatus": 403, "message": "Profile is age restricted" } ``` An explicit...',
        docsUrl: "https://docs.scrapecreators.com/v2/instagram/user/posts",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v2/instagram/user/posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
