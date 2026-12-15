// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Facebook: Comments",
        summary:
            "Fetches comments from a Facebook post or reel with cursor-based pagination.",
        description:
            "Fetches comments from a Facebook post or reel with cursor-based pagination. Each comment includes id, text, created_at, reply_count, reaction_count, and author details with name and profile_picture. The attachments array contains image, GIF, video and sticker media when Facebook returns them, with type, id, url, preview_url, width and height. Text-only comments have an empty attachments array. Missing attachment values are null, and media URLs can expire. Passing a feedback_id instead of a url significantly speeds up the request. The default Most relevant view (sort=most_relevant) can filter comments. Set sort=all to request Facebook's unfiltered view; this does not guarantee every counted comment is available. Keep the same sort on every cursor page. For unfiltered replies, pass the comment's fresh expansion_token from these sort=all results to /v1/facebook/post/comment/replies.",
        docsUrl: "https://docs.scrapecreators.com/v1/facebook/post/comments",
        categories: ["facebook"],
    },
    request: { method: "GET", path: "/v1/facebook/post/comments" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
