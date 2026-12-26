// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Snapchat: Spotlight by Link",
        summary: "Fetches public data for a Snapchat Spotlight video by URL.",
        description:
            "Fetches public data for a Snapchat Spotlight video by URL. Returns the snap id, description, creator, engagement counts, thumbnail, and content URL when Snapchat exposes them publicly.",
        docsUrl: "https://docs.scrapecreators.com/v1/snapchat/spotlight",
        categories: ["snapchat"],
    },
    request: { method: "GET", path: "/v1/snapchat/spotlight" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
