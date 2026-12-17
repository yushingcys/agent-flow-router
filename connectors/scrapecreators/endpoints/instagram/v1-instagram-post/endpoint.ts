// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Instagram: Post/Reel Info",
        summary:
            "Fetches detailed metadata for a single Instagram post or reel by shortcode or URL.",
        description:
            "Fetches detailed metadata for a single Instagram post or reel by shortcode or URL. Returns caption text, like count, comment count, video URL, video play count, video duration, display images, owner info, tagged users, carousel sidecar children when applicable, and the published time in `data.xdt_shortcode_media.created_at` as an ISO 8601 UTC date. The original Unix timestamp remains available in `data.xdt_shortcode_media.taken_at_timestamp`. Play counts are Instagram-only views and exclude cross-posted Facebook views. Set `include_play_count=false` to omit the play count and skip its additional fetch for a faster response. Play counts can sometimes be inaccurate. `is_paid_partnership` is true or false when verified, or null if unavailable or its lookup fails. It is a paid-partnership disclosure, not proof that a post is currently running as an ad.",
        docsUrl: "https://docs.scrapecreators.com/v1/instagram/post",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v1/instagram/post" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
