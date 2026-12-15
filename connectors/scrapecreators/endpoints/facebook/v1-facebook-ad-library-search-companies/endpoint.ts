// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Facebook: Search for Companies",
        summary:
            "Searches for companies by name in the Meta Ad Library and returns their page IDs for use with other ad library endpoints.",
        description:
            "Searches for companies by name in the Meta Ad Library and returns their page IDs for use with other ad library endpoints. Each result includes page_id, name, category, likes, verification status, and Instagram details like ig_username and ig_followers.",
        docsUrl:
            "https://docs.scrapecreators.com/v1/facebook/adLibrary/search/companies",
        categories: ["facebook"],
    },
    endpoint: "/v1/facebook/ad-library/search/companies",
    request: { method: "GET", path: "/v1/facebook/adLibrary/search/companies" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
