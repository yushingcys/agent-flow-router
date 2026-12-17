// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Facebook: Profile Posts",
        summary:
            "Returns publicly visible Facebook profile posts, limited to 3 posts per page due to API limitations.",
        description:
            "Returns publicly visible Facebook profile posts, limited to 3 posts per page due to API limitations. Each post includes id, text, url, reactionCount, commentCount, publishTime, videoDetails with sdUrl, hdUrl, and thumbnailUrl, plus topComments. Link shares can include link_attachment with url, title, description, source, and image_url; unavailable preview fields are null. Mixed photo/video posts retain their images and story url, with available video media in videoDetails and a video permalink. Accepts either a url or pageId parameter, where pageId is faster. posts[].is_paid_partnership is a nullable boolean: true when Facebook supplies a paid-partnership label or an explicit paid branded-content relationship; null when unknown or no disclosure is supplied. It currently never returns false: a missing disclosure does not establish that a post has no sponsorship. posts[].parent_publication_time is each post's verified parent/timeline publication time as an ISO 8601 UTC string, or null when unknown. It comes from that post's own root Story timestamp only when the post ID and publisher match, not from attached media or a shared original. Existing publishTime values are unchanged. Do not infer parent time using a fixed offset. Timestamp availability does not guarantee that every post can be retrieved.",
        docsUrl: "https://docs.scrapecreators.com/v1/facebook/profile/posts",
        categories: ["facebook"],
    },
    request: { method: "GET", path: "/v1/facebook/profile/posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
