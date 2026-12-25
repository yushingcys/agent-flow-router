// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI eBay Seller Listings",
        summary:
            "List the items one eBay seller has for sale, by username, 60 a page: each listing's item id, title, link, price, currency, condition, Buy It Now or auction, shipping, location and image.",
        description:
            "List the items one eBay seller has for sale, by username, 60 a page: each listing's item id, title, link, price, currency, condition, Buy It Now or auction, shipping, location and image.",
        docsUrl: "https://getanyapi.com/api/ebay/seller-listings",
        categories: ["ebay"],
    },
    endpoint: "/ebay.seller_listings",
    request: { method: "POST", path: "/v1/run/ebay.seller_listings" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00213 },
            label: "request",
        },
    },
});
