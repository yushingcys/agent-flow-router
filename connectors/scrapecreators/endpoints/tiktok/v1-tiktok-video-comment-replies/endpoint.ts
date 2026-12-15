// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators TikTok: Comment Replies",
        summary: "Fetches replies to a specific TikTok comment by its ID.",
        description:
            "Fetches replies to a specific TikTok comment by its ID. Returns `comments`, an array of comment objects each with `text`, `user` info, and `create_time`. Paginate with `cursor` from the previous response.",
        docsUrl:
            "https://docs.scrapecreators.com/v1/tiktok/video/comment/replies",
        categories: ["tiktok"],
    },
    request: { method: "GET", path: "/v1/tiktok/video/comment/replies" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
