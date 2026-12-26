// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Flickr: Profile",
        summary:
            "Returns the profile name, bio, avatar, website, and public counts when available.",
        description:
            "Returns the profile name, bio, avatar, website, and public counts when available. Accepts a Flickr profile or photostream URL.",
        docsUrl: "https://docs.scrapecreators.com/v1/flickr/profile",
        categories: ["flickr"],
    },
    request: { method: "GET", path: "/v1/flickr/profile" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
