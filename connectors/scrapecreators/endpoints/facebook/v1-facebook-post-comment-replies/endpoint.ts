// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Facebook: Comment Replies",
        summary: "Get the replies to a comment with cursor-based pagination.",
        description:
            "Get the replies to a comment with cursor-based pagination. Each reply includes an attachments array for image, GIF, video and sticker media that Facebook returns, with type, id, url, preview_url, width and height. Text-only replies have an empty attachments array. Missing attachment values are null, and media URLs can expire. For unfiltered replies, first fetch /v1/facebook/post/comments with sort=all, then pass the comment's feedback_id and fresh expansion_token from those results. This route does not accept sort; the token carries the comment view.",
        docsUrl:
            "https://docs.scrapecreators.com/v1/facebook/post/comment/replies",
        categories: ["facebook"],
    },
    request: { method: "GET", path: "/v1/facebook/post/comment/replies" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
