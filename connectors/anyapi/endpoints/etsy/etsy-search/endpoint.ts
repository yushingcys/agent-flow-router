// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Etsy Search",
        summary:
            "Search Etsy listings by keyword, the same results an Etsy search or /market page shows, with optional sort, price range and page, and get title, price, original price, image, shop, shop rating and ...",
        description:
            "Search Etsy listings by keyword, the same results an Etsy search or /market page shows, with optional sort, price range and page, and get title, price, original price, image, shop, shop rating and ad flag for each listing in one normalized response.",
        docsUrl: "https://getanyapi.com/api/etsy/search",
        categories: ["etsy"],
    },
    endpoint: "/etsy.search",
    request: { method: "POST", path: "/v1/run/etsy.search" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.0009 },
            label: "request",
        },
    },
});
