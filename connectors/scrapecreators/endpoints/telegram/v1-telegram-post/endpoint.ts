// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Telegram: Post Details",
        summary:
            "Retrieves one public Telegram post with its text, publish date, views, reactions when exposed, forward source, media previews, and link preview.",
        description:
            "Retrieves one public Telegram post with its text, publish date, views, reactions when exposed, forward source, media previews, and link preview. This endpoint uses Telegram's public post widget without a logged-in account. Private and invite-only posts are not supported.",
        docsUrl: "https://docs.scrapecreators.com/v1/telegram/post",
        categories: ["telegram"],
    },
    request: { method: "GET", path: "/v1/telegram/post" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
