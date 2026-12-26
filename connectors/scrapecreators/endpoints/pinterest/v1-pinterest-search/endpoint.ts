// GENERATED from https://docs.scrapecreators.com/openapi.json.
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "ScrapeCreators Pinterest: Search",
        summary:
            "Searches Pinterest for pins matching a query, returning results with id, url, title, description, images, link, domain, board info, and pinner details.",
        description:
            "Searches Pinterest for pins matching a query, returning results with id, url, title, description, images, link, domain, board info, and pinner details. Supports pagination via cursor and a trim option for lighter responses.",
        docsUrl: "https://docs.scrapecreators.com/v1/pinterest/search",
        categories: ["pinterest"],
    },
    request: { method: "GET", path: "/v1/pinterest/search" },
    input: { schema: { queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 1 },
        },
    },
});
