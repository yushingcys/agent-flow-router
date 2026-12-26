// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Flickr: Post",
        summary:
            "Returns the post title, description, author, license, tags, dates, engagement counts, and image URLs when Flickr exposes them.",
        description:
            "Returns the post title, description, author, license, tags, dates, engagement counts, and image URLs when Flickr exposes them. This endpoint returns image links and does not download or rehost original files.",
        docsUrl: "https://docs.scrapecreators.com/v1/flickr/post",
        categories: ["flickr"],
    },
    request: { method: "GET", path: "/v1/flickr/post" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
