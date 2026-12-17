// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Facebook: Event Details",
        summary: "Get a specific event by its URL or id",
        description: "Get a specific event by its URL or id",
        docsUrl: "https://docs.scrapecreators.com/v1/facebook/event/details",
        categories: ["facebook"],
    },
    request: { method: "GET", path: "/v1/facebook/event/details" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
