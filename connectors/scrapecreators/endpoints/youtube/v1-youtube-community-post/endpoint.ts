// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators YouTube: Community Post Details",
        summary:
            "Retrieves the full details of a YouTube community post, including its text content, attached images, like count, publish date, and associated channel info.",
        description:
            "Retrieves the full details of a YouTube community post, including its text content, attached images, like count, publish date, and associated channel info. Also returns a linked video if the post includes one.",
        docsUrl: "https://docs.scrapecreators.com/v1/youtube/community-post",
        categories: ["youtube"],
    },
    request: { method: "GET", path: "/v1/youtube/community-post" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
