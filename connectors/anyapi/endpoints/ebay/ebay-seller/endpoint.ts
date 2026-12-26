// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI eBay Seller",
        summary:
            "Look up one eBay seller by username and get its store name and link, positive feedback share, items sold, followers, feedback score, member-since date, country, business and Top Rated status, and 1...",
        description:
            "Look up one eBay seller by username and get its store name and link, positive feedback share, items sold, followers, feedback score, member-since date, country, business and Top Rated status, and 12-month rating counts, in one normalized response.",
        docsUrl: "https://getanyapi.com/api/ebay/seller",
        categories: ["ebay"],
    },
    endpoint: "/ebay.seller",
    request: { method: "POST", path: "/v1/run/ebay.seller" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
