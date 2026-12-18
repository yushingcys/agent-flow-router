// GENERATED from https://api.getanyapi.com/openapi.json and https://api.getanyapi.com/catalog (pricing).
import { defineEndpoint, UsageModelKind } from "@shared/core";
import { zQuery } from "../../../schema/query.ts";
import { zBody } from "./schema/inputs.ts";

export default defineEndpoint({
    meta: {
        displayName: "AnyAPI TikTok Shop Product Reviews",
        summary:
            "Fetch customer reviews for a TikTok Shop product by URL (rating, text, reviewer, country, and verified-purchase flag).",
        description:
            "Fetch customer reviews for a TikTok Shop product by URL (rating, text, reviewer, country, and verified-purchase flag).",
        docsUrl: "https://getanyapi.com/api/tiktok-shop/product-reviews",
        categories: ["tiktok-shop"],
    },
    endpoint: "/tiktok_shop.product_reviews",
    request: { method: "POST", path: "/v1/run/tiktok_shop.product_reviews" },
    input: { schema: { body: zBody, queryParams: zQuery } },
    usage: {
        model: {
            kind: UsageModelKind.PER_CALL,
            consumes: { credit: "default", amount: 0.00095 },
            label: "request",
        },
    },
});
