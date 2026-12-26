// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Kwai: Post",
        summary:
            "Fetches public Kwai post details including caption, media URLs, cover images, counts, author info, and music metadata.",
        description:
            "Fetches public Kwai post details including caption, media URLs, cover images, counts, author info, and music metadata. Uses Kwai's public web API endpoint, not HTML scraping.",
        docsUrl: "https://docs.scrapecreators.com/v1/kwai/post",
        categories: ["kwai"],
    },
    request: { method: "GET", path: "/v1/kwai/post" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
