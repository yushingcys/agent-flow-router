// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Flickr: User Posts",
        summary: "Uses Flickr’s public search filtered to the profile owner.",
        description:
            "Uses Flickr’s public search filtered to the profile owner. For large accounts, Flickr exposes up to 4,000 results through this surface, so this is not a full archive export. Use cursor with the same profile URL. The example shows one result from the page.",
        docsUrl: "https://docs.scrapecreators.com/v1/flickr/user/posts",
        categories: ["flickr"],
    },
    request: { method: "GET", path: "/v1/flickr/user/posts" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
