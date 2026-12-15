// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Facebook: Profile Events",
        summary: "Get the events of a public Facebook page",
        description: "Get the events of a public Facebook page",
        docsUrl: "https://docs.scrapecreators.com/v1/facebook/profile/events",
        categories: ["facebook"],
    },
    request: { method: "GET", path: "/v1/facebook/profile/events" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
