// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI Etsy Category Listings",
        summary:
            "List the listings on one page of an Etsy category (for example jewelry/necklaces): each listing's id, title, link, price and sale price, currency, image, the shop selling it, and whether it is an ad.",
        description:
            "List the listings on one page of an Etsy category (for example jewelry/necklaces): each listing's id, title, link, price and sale price, currency, image, the shop selling it, and whether it is an ad.",
        docsUrl: "https://getanyapi.com/api/etsy/category-listings",
        categories: ["etsy"],
    },
    endpoint: "/etsy.category_listings",
    request: { method: "POST", path: "/v1/run/etsy.category_listings" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00085 },
            label: "request",
        },
    },
});
