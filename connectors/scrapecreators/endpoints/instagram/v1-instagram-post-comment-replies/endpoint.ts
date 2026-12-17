// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Instagram: Comment Replies",
        summary:
            "Retrieves the public replies to a specific Instagram comment.",
        description:
            "Retrieves the public replies to a specific Instagram comment. Pass the post or reel URL and the parent comment's `id` from the Comments endpoint. Returns reply text, timestamps, engagement counts, parent comment ID, and user details. Paginate with `cursor` when `has_more` is true.",
        docsUrl:
            "https://docs.scrapecreators.com/v1/instagram/post/comment/replies",
        categories: ["instagram"],
    },
    request: { method: "GET", path: "/v1/instagram/post/comment/replies" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
